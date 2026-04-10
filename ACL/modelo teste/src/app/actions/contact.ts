"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(3, { message: "O nome deve ter no mínimo 3 caracteres." }),
  company: z.string().min(2, { message: "Informe a empresa ou frota." }),
  phone: z.string().min(10, { message: "Informe um telefone válido com DDD." }),
  serviceType: z.enum(["protecao", "assistencia", "rastreamento", "outro"], {
    message: "Selecione um tipo de serviço válido.",
  }),
});

export type ContactState = {
  success?: boolean;
  message?: string;
  errors?: {
    name?: string[];
    company?: string[];
    phone?: string[];
    serviceType?: string[];
  };
};

export async function submitContact(prevState: ContactState, formData: FormData): Promise<ContactState> {
  const rawData = {
    name: formData.get("name"),
    company: formData.get("company"),
    phone: formData.get("phone"),
    serviceType: formData.get("serviceType"),
  };

  const validatedFields = contactSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Verifique os erros nos campos e tente novamente.",
    };
  }

  // Simulate network delay for webhook post / CRM insertion
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Log to console simulating a successful webhook capture
  console.log("=== NOVO LEAD CAPTURADO ===");
  console.log(validatedFields.data);
  console.log("===========================");

  return {
    success: true,
    message: "Cotação solicitada com sucesso! Nossos especialistas entrarão em contato via WhatsApp rapidamente.",
  };
}
