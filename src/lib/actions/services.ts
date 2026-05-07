"use server";

import { prisma } from "@/lib/prisma";
import { serviceSchema } from "@/lib/validations";
import { revalidatePath } from "next/cache";
import { slugify } from "@/lib/utils";
import { auth } from "@/lib/auth";

async function requireAdmin() {
  const session = await auth();
  if (!session) throw new Error("No autorizado");
}

export async function getServices() {
  return prisma.service.findMany({
    include: { category: true },
    orderBy: [{ featured: "desc" }, { name: "asc" }],
  });
}

export async function getCategories() {
  return prisma.category.findMany({ orderBy: { order: "asc" } });
}

export async function createService(raw: unknown) {
  await requireAdmin();
  const parsed = serviceSchema.safeParse(raw);
  if (!parsed.success) return { error: "Datos inválidos", issues: parsed.error.issues };

  const slug = slugify(parsed.data.name);
  const service = await prisma.service.create({
    data: { ...parsed.data, slug },
  });
  revalidatePath("/admin/servicios");
  revalidatePath("/");
  return { success: true, service };
}

export async function updateService(id: string, raw: unknown) {
  await requireAdmin();
  const parsed = serviceSchema.safeParse(raw);
  if (!parsed.success) return { error: "Datos inválidos" };

  const service = await prisma.service.update({
    where: { id },
    data: { ...parsed.data, slug: slugify(parsed.data.name) },
  });
  revalidatePath("/admin/servicios");
  revalidatePath("/");
  return { success: true, service };
}

export async function deleteService(id: string) {
  await requireAdmin();
  await prisma.service.delete({ where: { id } });
  revalidatePath("/admin/servicios");
  revalidatePath("/");
  return { success: true };
}

export async function createCategory(name: string, description?: string) {
  await requireAdmin();
  const slug = slugify(name);
  const category = await prisma.category.create({ data: { name, slug, description } });
  revalidatePath("/admin/servicios");
  return { success: true, category };
}
