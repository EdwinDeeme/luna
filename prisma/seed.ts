import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌙 Seeding Luna Terapias & Spa...");

  // Admin user
  const hashedPassword = await bcrypt.hash("luna2024", 10);
  await prisma.user.upsert({
    where: { email: "admin@luna.com" },
    update: {},
    create: { name: "Admin Luna", email: "admin@luna.com", password: hashedPassword, role: "ADMIN" },
  });

  // Categories
  const cats = await Promise.all([
    prisma.category.upsert({ where: { slug: "masajes" },   update: {}, create: { name: "Masajes",             slug: "masajes",   description: "Técnicas de masaje terapéutico y relajante",      order: 1 } }),
    prisma.category.upsert({ where: { slug: "facial" },    update: {}, create: { name: "Tratamientos Faciales", slug: "facial",   description: "Cuidado y nutrición profunda del rostro",          order: 2 } }),
    prisma.category.upsert({ where: { slug: "corporal" },  update: {}, create: { name: "Tratamientos Corporales", slug: "corporal", description: "Reductivos, tonificantes y detox",              order: 3 } }),
    prisma.category.upsert({ where: { slug: "bienestar" }, update: {}, create: { name: "Bienestar",            slug: "bienestar", description: "Terapias energéticas y de relajación profunda",   order: 4 } }),
  ]);

  const [masajes, facial, corporal, bienestar] = cats;

  // Services
  const services = [
    { name: "Masaje Relajante",          slug: "masaje-relajante",          categoryId: masajes.id,   duration: 60,  price: 25000, featured: true,  shortDescription: "Libera tensiones con técnicas suaves y aceites esenciales.", description: "Un masaje de cuerpo completo que combina técnicas suecas y aromaterapia para liberar tensiones musculares y calmar la mente.", benefits: ["Reduce el estrés","Mejora la circulación","Alivia tensiones musculares","Promueve el sueño profundo"] },
    { name: "Masaje Deportivo",          slug: "masaje-deportivo",          categoryId: masajes.id,   duration: 75,  price: 30000, featured: false, shortDescription: "Recuperación muscular profunda para deportistas.", description: "Diseñado para deportistas y personas activas. Trabaja en los grupos musculares más exigidos para acelerar la recuperación.", benefits: ["Acelera recuperación","Aumenta flexibilidad","Reduce lesiones","Mejora rendimiento"] },
    { name: "Limpieza Facial Profunda",  slug: "limpieza-facial-profunda",  categoryId: facial.id,    duration: 75,  price: 28000, featured: true,  shortDescription: "Limpieza, exfoliación e hidratación intensiva.", description: "Tratamiento facial completo que incluye limpieza profunda, extracción de comedones, exfoliación y mascarilla hidratante personalizada.", benefits: ["Poros limpios y reducidos","Piel luminosa","Hidratación profunda","Previene el acné"] },
    { name: "Spa de Pies",               slug: "spa-de-pies",               categoryId: bienestar.id, duration: 45,  price: 15000, featured: true,  shortDescription: "Relajación y cuidado completo para tus pies.", description: "Tratamiento revitalizante que incluye baño relajante, exfoliación, hidratación y masaje de pies y pantorrillas.", benefits: ["Suaviza la piel","Relaja y desestresa","Mejora circulación","Elimina callosidades"] },
    { name: "Detox Energético",          slug: "detox-energetico",          categoryId: bienestar.id, duration: 90,  price: 40000, featured: true,  shortDescription: "Terapia de purificación y equilibrio energético.", description: "Combina técnicas orientales de energía con aromaterapia y presión de puntos para limpiar el cuerpo y equilibrar la energía vital.", benefits: ["Elimina toxinas","Equilibra la energía","Reduce la ansiedad","Activa el sistema inmune"] },
    { name: "Radiofrecuencia Corporal",  slug: "radiofrecuencia-corporal",  categoryId: corporal.id,  duration: 60,  price: 45000, featured: true,  shortDescription: "Reafirma y rejuvenece la piel con tecnología de punta.", description: "Tratamiento con tecnología de radiofrecuencia que estimula el colágeno, reafirma la piel y mejora la apariencia de la celulitis.", benefits: ["Reafirma la piel","Estimula colágeno","Reduce celulitis","Resultados visibles desde la 1ª sesión"], contraindications: ["Embarazo","Marcapasos","Implantes metálicos en la zona"] },
    { name: "Gimnasia Pasiva",           slug: "gimnasia-pasiva",           categoryId: corporal.id,  duration: 45,  price: 35000, featured: false, shortDescription: "Tonificación muscular sin esfuerzo.", description: "Técnica que utiliza corrientes eléctricas de baja frecuencia para contraer y tonificar los músculos sin esfuerzo físico.", benefits: ["Tonifica músculos","Reduce medidas","Sin esfuerzo","Ideal post-parto"], contraindications: ["Embarazo","Marcapasos","Epilepsia"] },
    { name: "Cavitación",                slug: "cavitacion",                categoryId: corporal.id,  duration: 60,  price: 42000, featured: false, shortDescription: "Elimina grasa localizada con ultrasonidos.", description: "Tratamiento no invasivo con ultrasonidos de baja frecuencia que destruye células grasas localizadas de forma segura y efectiva.", benefits: ["Elimina grasa localizada","Moldea el cuerpo","No invasivo","Sin tiempo de recuperación"], contraindications: ["Embarazo","Hepatitis","Marcapasos"] },
    { name: "Maderoterapia",             slug: "maderoterapia",             categoryId: corporal.id,  duration: 60,  price: 32000, featured: false, shortDescription: "Masaje reductivo con instrumentos de madera.", description: "Técnica colombiana que utiliza instrumentos de madera para realizar movimientos de drenaje y moldeo corporal.", benefits: ["Reduce medidas","Activa el drenaje linfático","Elimina celulitis","Moldea la figura"] },
    { name: "Terapia de Relajación",     slug: "terapia-relajacion",        categoryId: bienestar.id, duration: 90,  price: 38000, featured: false, shortDescription: "Sesión completa de bienestar mental y físico.", description: "Experiencia de relajación total que combina meditación guiada, aromaterapia, música terapéutica y técnicas de respiración.", benefits: ["Reduce el cortisol","Mejora el sueño","Alivia la ansiedad","Bienestar integral"] },
  ];

  for (const s of services) {
    await prisma.service.upsert({ where: { slug: s.slug }, update: {}, create: { ...s, images: [], contraindications: s.contraindications ?? [], active: true } });
  }

  // Testimonials
  const testimonials = [
    { clientName: "Sofía R.",   rating: 5, comment: "El masaje relajante fue increíble. Salí completamente renovada. Definitivamente vuelvo.", service: "Masaje Relajante"     },
    { clientName: "Andrea M.",  rating: 5, comment: "La limpieza facial cambió mi piel por completo. El ambiente es hermoso y la atención, impecable.", service: "Limpieza Facial" },
    { clientName: "Valeria C.", rating: 5, comment: "El spa de pies fue una experiencia 10/10. Me encantó el ambiente y el cuidado al detalle.", service: "Spa de Pies"         },
    { clientName: "Daniela F.", rating: 5, comment: "La radiofrecuencia dio resultados desde la primera sesión. Súper recomendado.", service: "Radiofrecuencia Corporal"        },
    { clientName: "María L.",   rating: 5, comment: "El detox energético fue transformador. Me fui sintiéndome liviana y llena de energía.", service: "Detox Energético"         },
    { clientName: "Karen B.",   rating: 5, comment: "Vine con mucho estrés y salí completamente diferente. El personal es muy profesional.", service: "Terapia de Relajación"    },
  ];

  for (const t of testimonials) {
    await prisma.testimonial.create({ data: { ...t, active: true } }).catch(() => {});
  }

  // Business settings
  await prisma.businessSettings.upsert({
    where: { id: "settings" },
    update: {},
    create: { id: "settings", openTime: "09:00", closeTime: "18:00", slotDuration: 30, workDays: [1,2,3,4,5,6], whatsappNumber: "50600000000", address: "San José, Costa Rica" },
  });

  console.log("✅ Seed completado!");
}

main().catch(console.error).finally(() => prisma.$disconnect());
