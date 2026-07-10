import { Router } from "express";
import { z } from "zod";
import { findMenuItem } from "../data.js";
import { supabaseForUser } from "../supabase.js";
import { validate } from "../middleware/validate.js";
import { ApiError } from "../middleware/errorHandler.js";
import { requireAuth, type AuthedRequest } from "../middleware/requireAuth.js";

const router = Router();

const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        itemId: z.string().max(40),
        quantity: z.number().int().min(1).max(20),
      })
    )
    .min(1)
    .max(50),
  address: z.string().trim().min(8).max(200),
  phone: z
    .string()
    .trim()
    .regex(/^01\d{9}$/, "Must be a valid Bangladeshi mobile number (01XXXXXXXXX)"),
  note: z.string().trim().max(300).optional().default(""),
  paymentMethod: z.enum(["cod", "bkash", "card"]),
});

interface OrderItemRow {
  item_name: string;
  unit_price: number;
  quantity: number;
}

function toOrderResponse(
  order: {
    id: number;
    restaurant_name: string;
    subtotal: number;
    delivery_fee: number;
    total: number;
    address: string;
    phone: string;
    payment_method: string;
    status: string;
    created_at: string;
  },
  items: OrderItemRow[]
) {
  return {
    id: String(order.id),
    restaurantName: order.restaurant_name,
    items: items.map((i) => ({
      name: i.item_name,
      unitPrice: Number(i.unit_price),
      quantity: i.quantity,
    })),
    subtotal: Number(order.subtotal),
    deliveryFee: Number(order.delivery_fee),
    total: Number(order.total),
    address: order.address,
    phone: order.phone,
    paymentMethod: order.payment_method,
    status: order.status,
    createdAt: order.created_at,
  };
}

/**
 * Create an order. The client sends only item ids and quantities —
 * every price, the delivery fee and the total are recomputed here from
 * the server's own menu data, so a tampered cart cannot change what is
 * charged. The insert runs as the authenticated user, so RLS applies.
 */
router.post("/", requireAuth, validate(createOrderSchema), async (req, res) => {
  const { user, accessToken } = req as AuthedRequest;
  const { items, address, phone, note, paymentMethod } = req.body as z.infer<
    typeof createOrderSchema
  >;

  // Resolve every item against the server-side menu.
  const resolved = items.map(({ itemId, quantity }) => {
    const found = findMenuItem(itemId);
    if (!found) throw new ApiError(400, `Unknown menu item: ${itemId}`);
    return { ...found, quantity };
  });

  // One restaurant per order.
  const restaurant = resolved[0].restaurant;
  if (resolved.some((r) => r.restaurant.id !== restaurant.id)) {
    throw new ApiError(400, "All items must be from the same restaurant");
  }

  const subtotal = resolved.reduce(
    (sum, r) => sum + r.item.price * r.quantity,
    0
  );
  if (subtotal < restaurant.minOrder) {
    throw new ApiError(
      400,
      `Minimum order for ${restaurant.name} is ৳${restaurant.minOrder}`
    );
  }
  const deliveryFee = restaurant.deliveryFee;
  const total = subtotal + deliveryFee;

  const db = supabaseForUser(accessToken);
  const { data: order, error } = await db
    .from("orders")
    .insert({
      user_id: user.id,
      restaurant_name: restaurant.name,
      subtotal,
      delivery_fee: deliveryFee,
      total,
      address,
      phone,
      note,
      payment_method: paymentMethod,
      status: "pending",
    })
    .select("*")
    .single();
  if (error || !order) {
    console.error("[orders] insert failed:", error?.message);
    throw new ApiError(500, "Could not place the order. Please try again.");
  }

  const itemRows: OrderItemRow[] = resolved.map((r) => ({
    item_name: r.item.name,
    unit_price: r.item.price,
    quantity: r.quantity,
  }));
  const { error: itemsError } = await db
    .from("order_items")
    .insert(itemRows.map((row) => ({ ...row, order_id: order.id })));
  if (itemsError) {
    // Don't leave a half-written order behind.
    await db.from("orders").delete().eq("id", order.id);
    console.error("[orders] items insert failed:", itemsError.message);
    throw new ApiError(500, "Could not place the order. Please try again.");
  }

  res.status(201).json({ order: toOrderResponse(order, itemRows) });
});

/** List the authenticated user's orders (RLS scopes rows to them). */
router.get("/", requireAuth, async (req, res) => {
  const { accessToken } = req as AuthedRequest;
  const { data, error } = await supabaseForUser(accessToken)
    .from("orders")
    .select("*, order_items(item_name, unit_price, quantity)")
    .order("created_at", { ascending: false })
    .limit(30);
  if (error) {
    console.error("[orders] list failed:", error.message);
    throw new ApiError(500, "Could not load orders");
  }
  res.json({
    orders: data.map((o) => toOrderResponse(o, o.order_items ?? [])),
  });
});

export default router;
