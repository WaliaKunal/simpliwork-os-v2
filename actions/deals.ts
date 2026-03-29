
"use server";

import { z } from "zod";

const schema = z.object({
  title: z.string(),
  description: z.string(),
});

export async function createDeal(prevState: any, formData: FormData) {
  const validatedFields = schema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "",
    };
  }

  // Save deal to database...
  return { message: "Success!" };
}
