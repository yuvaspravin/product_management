import { z } from "zod";

export const productSchema = z.object({
  productName: z.string().trim().min(1, "Product Name is required"),

  category: z.string().trim().min(1, "Category is required"),

  price: z.coerce.number().positive("Price must be greater than 0"),

  stock: z.coerce.number().min(0, "Stock cannot be negative"),
});
