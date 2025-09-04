import { Router } from "express";
import { authentication } from "../middlewares/authentication";
import {
  GetProduct,
  GetProductById,
  GetUserProduct,
  PostProduct,
  PatchProduct,
  DeleteProduct,
} from "../controllers/product";

const router = Router();

router.post("/", authentication, PostProduct);
router.get("/", authentication, GetUserProduct);
router.get("/all", authentication, GetProduct);
router.get("/:productId", authentication, GetProductById);
router.patch("/:productId", authentication, PatchProduct);
router.delete("/:productId", authentication, DeleteProduct);

export default router;
