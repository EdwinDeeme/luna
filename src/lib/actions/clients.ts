"use server";

import { prisma } from "@/lib/prisma";
import { clientSchema } from "@/lib/validations";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";

async function requireAdmin() {
  const session = await auth();
  if (!session) throw new Error("No autorizado");
}

export async function getClients(search?: string) {
  return prisma.client.findMany({
    where: search
      ? { OR: [{ name: { contains: search, mode: "insensitive" } }, { email: { contains: search, mode: "insensitive" } }] }
      : undefined,
    include: { _count: { select: { appointments: true } } },
    orderBy: { createdAt: "desc" },
  });
}

export async function getClientWithHistory(id: string) {
  return prisma.client.findUnique({
    where: { id },
    include: {
      appointments: {
        include: { service: true },
        orderBy: { startTime: "desc" },
      },
    },
  });
}

export async function updateClient(id: string, raw: unknown) {
  await requireAdmin();
  const parsed = clientSchema.safeParse(raw);
  if (!parsed.success) return { error: "Datos inválidos" };
  const client = await prisma.client.update({ where: { id }, data: parsed.data });
  revalidatePath("/admin/clientes");
  return { success: true, client };
}

export async function deleteClient(id: string) {
  await requireAdmin();
  await prisma.client.delete({ where: { id } });
  revalidatePath("/admin/clientes");
  return { success: true };
}
