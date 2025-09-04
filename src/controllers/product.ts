import type { Request, Response, NextFunction } from "express";
import { ProductResponse, ProductSchema } from "../schemas/product";
import {
  CreateProduct,
  Delete,
  Product,
  ProductById,
  Update,
  UserProduct,
} from "../services/product";
import { createResponse } from "../Utils/Response";

export async function PostProduct(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const userId = (req as any).user.id;
    const { name, price, quantity } = req.body;
    ProductSchema.parse({
      name,
      price: Number(price),
      quantity: Number(quantity),
    });

    const product: ProductResponse = await CreateProduct(req.body, userId);
    res.status(201).json(createResponse(201, "success", product));
  } catch (err) {
    next(err);
  }
}

export async function GetProduct(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { page } = req.query;
    const NumberPage = page ? Number(page) : 1;
    const product: ProductResponse[] = await Product(NumberPage);
    res.status(200).json(createResponse(200, "success", product));
  } catch (err) {
    next(err);
  }
}

export async function GetUserProduct(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const userId = (req as any).user.id;
    const { page } = req.query;
    const pageNumber = page ? Number(page) : 1;
    const product: ProductResponse[] = await UserProduct(userId, pageNumber);
    res.status(200).json(createResponse(200, "success", product));
  } catch (err) {
    next(err);
  }
}

export async function GetProductById(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { productId } = req.params;

    const product: ProductResponse = await ProductById(Number(productId));

    res.status(200).json(createResponse(200, "success", product));
  } catch (err) {
    next(err);
  }
}

export async function PatchProduct(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { productId } = req.params;
    const userId = (req as any).user.id;
    const { name, price, quantity } = req.body;
    ProductSchema.parse({
      name,
      price: Number(price),
      quantity: Number(quantity),
    });

    const product = await Update(Number(productId), userId, req.body);
    res.status(200).json(createResponse(200, "success", product));
  } catch (err) {
    next(err);
  }
}
export async function DeleteProduct(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { productId } = req.params;
    const userId = (req as any).user.id;
    await Delete(Number(productId), userId);
    res.status(200).json(createResponse(200, "success", null));
  } catch (err) {
    next(err);
  }
}
