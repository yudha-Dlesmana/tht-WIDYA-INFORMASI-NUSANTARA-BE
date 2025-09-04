import { QueryResult } from "pg";
import { pool } from "../database/db";
import { ProductRequest, ProductResponse } from "../schemas/product";

export async function CreateProduct(
  req: ProductRequest,
  userId: string
): Promise<ProductResponse> {
  const { name, price, quantity } = req;

  const query = `
  INSERT INTO win.products (name, price, quantity, user_id)
  VALUES ($1, $2, $3, $4)
  RETURNING id, name, price, quantity, user_id
  `;
  const values = [name, price, quantity, userId];
  try {
    const result: QueryResult<ProductResponse> = await pool.query(
      query,
      values
    );
    return result.rows[0];
  } catch (err) {
    throw err;
  }
}

export async function Product(page: number = 1): Promise<ProductResponse[]> {
  const limit: number = 10;
  const offset: number = (page - 1) * limit;
  const query = `
  SELECT id, name, price, quantity, user_id FROM win.products 
  ORDER BY id
  LIMIT $1 OFFSET $2
  `;
  const values = [limit, offset];
  try {
    const result = await pool.query<ProductResponse>(query, values);
    return result.rows;
  } catch (err) {
    throw err;
  }
}

export async function UserProduct(
  userId: string,
  page: number = 1
): Promise<ProductResponse[]> {
  const limit: number = 10;
  const offset: number = (page - 1) * limit;
  const query = `
  SELECT id, name, price, quantity FROM win.products 
  WHERE user_id = $1
  ORDER BY id
  LIMIT $2 OFFSET $3
  `;
  const values = [userId, limit, offset];
  try {
    const result = await pool.query<ProductResponse>(query, values);
    return result.rows;
  } catch (err) {
    throw err;
  }
}

export async function ProductById(productId: number): Promise<ProductResponse> {
  const query = `
  SELECT id, name, price, quantity, user_id FROM win.products
  WHERE id = $1
  `;
  const values = [productId];
  try {
    const result = await pool.query<ProductResponse>(query, values);
    return result.rows[0];
  } catch (err) {
    throw err;
  }
}

export async function Update(
  productId: number,
  userId: string,
  req: ProductRequest
): Promise<ProductResponse> {
  const { name, price, quantity } = req;
  const query = `
  UPDATE win.products
  SET name = $1, price = $2, quantity = $3
  WHERE id = $4 AND user_id = $5
  RETURNING id, name, price, quantity
  `;
  const values = [name, price, quantity, productId, userId];
  try {
    const result: QueryResult<ProductResponse> = await pool.query(
      query,
      values
    );
    return result.rows[0];
  } catch (err) {
    throw err;
  }
}

export async function Delete(ProductId: Number, userId: string): Promise<void> {
  const query = `
  DELETE FROM win.products
  WHERE id = $1 AND user_id = $2`;
  const values = [ProductId, userId];

  try {
    const result = await pool.query(query, values);
    if (result.rowCount === 0) {
      throw new Error("Product not found or already deleted");
    }
  } catch (err) {
    throw err;
  }
}
