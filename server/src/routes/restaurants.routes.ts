import { Router } from "express";
import { findRestaurantBySlug, restaurants } from "../data.js";
import { ApiError } from "../middleware/errorHandler.js";

const router = Router();

/** Public list — menus omitted to keep the payload small. */
router.get("/", (_req, res) => {
  res.json({
    restaurants: restaurants.map(({ menu: _menu, ...summary }) => summary),
  });
});

router.get("/:slug", (req, res) => {
  const restaurant = findRestaurantBySlug(req.params.slug);
  if (!restaurant) throw new ApiError(404, "Restaurant not found");
  res.json({ restaurant });
});

export default router;
