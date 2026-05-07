"use server";

import { prisma } from "@/lib/prisma";
import { bookingSchema, appointmentUpdateSchema } from "@/lib/validations";
import { revalidatePath } from "next/cache";
import { addMinutes } from "date-fns";

export async function getAvailableSlots(serviceIds: string[], date: string) {
  const services = await prisma.service.findMany({ where: { id: { in: serviceIds } } });
  if (services.length === 0) return { slots: [] };

  // Total duration = sum of all selected services
  const totalDuration = services.reduce((acc, s) => acc + s.duration, 0);

  const dayStart = new Date(`${date}T00:00:00`);
  const dayEnd = new Date(`${date}T23:59:59`);

  const [settings, existing, blocked] = await Promise.all([
    prisma.businessSettings.findFirst(),
    prisma.appointment.findMany({
      where: {
        startTime: { gte: dayStart, lte: dayEnd },
        status: { notIn: ["CANCELLED"] },
      },
      select: { startTime: true, endTime: true },
    }),
    prisma.blockedSlot.findMany({
      where: {
        startTime: { gte: dayStart, lte: dayEnd },
      },
      select: { startTime: true, endTime: true },
    }),
  ]);

  const open = settings?.openTime ?? "09:00";
  const close = settings?.closeTime ?? "18:00";
  const slot = settings?.slotDuration ?? 30;

  const [openH, openM] = open.split(":").map(Number);
  const [closeH, closeM] = close.split(":").map(Number);
  const openMins = openH * 60 + openM;
  const closeMins = closeH * 60 + closeM;

  const busy = [...existing, ...blocked].map((b) => ({
    start: new Date(b.startTime).getTime(),
    end: new Date(b.endTime).getTime(),
  }));

  const slots: string[] = [];
  for (let t = openMins; t + totalDuration <= closeMins; t += slot) {
    const h = Math.floor(t / 60).toString().padStart(2, "0");
    const m = (t % 60).toString().padStart(2, "0");
    const slotStart = new Date(`${date}T${h}:${m}:00`).getTime();
    const slotEnd = slotStart + totalDuration * 60000;

    const overlap = busy.some((b) => slotStart < b.end && slotEnd > b.start);
    if (!overlap) slots.push(`${h}:${m}`);
  }

  return { slots };
}

export async function createAppointment(raw: unknown) {
  const parsed = bookingSchema.safeParse(raw);
  if (!parsed.success) return { error: "Datos inválidos" };

  const { serviceIds, date, time, name, email, phone, notes } = parsed.data;

  // Load all services in requested order
  const servicesMap = await prisma.service.findMany({ where: { id: { in: serviceIds } } });
  if (servicesMap.length !== serviceIds.length) return { error: "Servicio no encontrado" };

  // Preserve the user-selected order
  const services = serviceIds.map((id) => servicesMap.find((s) => s.id === id)!);

  const totalDuration = services.reduce((acc, s) => acc + s.duration, 0);
  const blockStart = new Date(`${date}T${time}:00`);
  const blockEnd = addMinutes(blockStart, totalDuration);

  const conflict = await prisma.appointment.findFirst({
    where: {
      status: { notIn: ["CANCELLED"] },
      OR: [{ startTime: { lt: blockEnd }, endTime: { gt: blockStart } }],
    },
  });
  if (conflict) return { error: "Ese horario ya no está disponible" };

  let client = await prisma.client.findUnique({ where: { email } });
  if (!client) {
    client = await prisma.client.create({ data: { name, email, phone } });
  } else {
    await prisma.client.update({ where: { id: client.id }, data: { name, phone } });
  }

  // Create one appointment per service, scheduled sequentially
  let cursor = blockStart;
  const appointments = [];
  for (const service of services) {
    const apptStart = cursor;
    const apptEnd = addMinutes(apptStart, service.duration);
    const appointment = await prisma.appointment.create({
      data: {
        clientId: client.id,
        serviceId: service.id,
        startTime: apptStart,
        endTime: apptEnd,
        totalPrice: service.price,
        notes,
        status: "PENDING",
      },
    });
    appointments.push(appointment);
    cursor = apptEnd;
  }

  revalidatePath("/admin");
  return { success: true, appointments };
}

export async function updateAppointmentStatus(id: string, raw: unknown) {
  const parsed = appointmentUpdateSchema.safeParse(raw);
  if (!parsed.success) return { error: "Datos inválidos" };

  const appointment = await prisma.appointment.update({
    where: { id },
    data: parsed.data,
  });

  revalidatePath("/admin");
  revalidatePath("/admin/citas");
  return { success: true, appointment };
}

export async function getAppointmentsForCalendar(start: string, end: string) {
  const appointments = await prisma.appointment.findMany({
    where: {
      startTime: { gte: new Date(start) },
      endTime: { lte: new Date(end) },
    },
    include: { client: true, service: true },
    orderBy: { startTime: "asc" },
  });
  return appointments;
}

export async function getDashboardStats() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayEnd = new Date(today);
  todayEnd.setHours(23, 59, 59, 999);

  const [todayCount, pendingCount, totalRevenue, popularServices] = await Promise.all([
    prisma.appointment.count({
      where: { startTime: { gte: today, lte: todayEnd }, status: { not: "CANCELLED" } },
    }),
    prisma.appointment.count({ where: { status: "PENDING" } }),
    prisma.appointment.aggregate({
      where: { status: "COMPLETED" },
      _sum: { totalPrice: true },
    }),
    prisma.appointment.groupBy({
      by: ["serviceId"],
      _count: { serviceId: true },
      orderBy: { _count: { serviceId: "desc" } },
      take: 5,
    }),
  ]);

  const serviceIds = popularServices.map((s) => s.serviceId);
  const services = await prisma.service.findMany({
    where: { id: { in: serviceIds } },
    select: { id: true, name: true },
  });

  const popular = popularServices.map((ps) => ({
    service: services.find((s) => s.id === ps.serviceId)?.name ?? "Desconocido",
    count: ps._count.serviceId,
  }));

  return {
    todayCount,
    pendingCount,
    totalRevenue: Number(totalRevenue._sum.totalPrice ?? 0),
    popular,
  };
}
