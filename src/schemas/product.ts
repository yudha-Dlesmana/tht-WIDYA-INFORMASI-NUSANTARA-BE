import z from "zod";

export const ProductSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  price: z.number().positive("Price must be positive"),
  quantity: z
    .number()
    .int()
    .nonnegative("Quantity cannot be negative")
    .optional(),
});
export type ProductRequest = z.infer<typeof ProductSchema>;

export type ProductResponse = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  userId?: string;
};
