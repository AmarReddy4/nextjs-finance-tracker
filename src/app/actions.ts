"use server";

import { db } from "@/db";
import { transactions } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function addTransaction(formData: FormData) {
  const description = formData.get("description") as string;
  const amount = parseFloat(formData.get("amount") as string);
  const category = formData.get("category") as string;
  const type = formData.get("type") as "income" | "expense";
  const date = formData.get("date") as string;

  if (!description || !amount || !category || !type || !date) {
    throw new Error("All fields are required");
  }

  await db.insert(transactions).values({
    description,
    amount,
    category,
    type,
    date,
  });

  revalidatePath("/");
  revalidatePath("/transactions");
}

export async function deleteTransaction(id: number) {
  await db.delete(transactions).where(eq(transactions.id, id));

  revalidatePath("/");
  revalidatePath("/transactions");
}
