import { CartStorageItem } from "@/types/cartStorageItem";

const readCart = (): CartStorageItem[] => {
  if (typeof window === "undefined") {
    return [];
  }

  const existingCart = localStorage.getItem("cart");
  let parsed: unknown = null;
  try {
    parsed = existingCart ? JSON.parse(existingCart) : [];
  } catch {
    parsed = [];
  }

  return Array.isArray(parsed) ? (parsed as CartStorageItem[]) : [];
};

const writeCart = (cart: CartStorageItem[]) => {
  if (typeof window === "undefined") return;
  localStorage.setItem("cart", JSON.stringify(cart));
};

export const handleAddItemToCart = (
  e: React.MouseEvent | null,
  menuId: string,
  instructions: string,
  setIsAdded?: React.Dispatch<React.SetStateAction<boolean>>,
) => {
  e?.stopPropagation();
  if (typeof window === "undefined") return;

  try {
    const cart = readCart();

    const itemIndex = cart.findIndex((item) => item.id === menuId);
    if (itemIndex > -1) {
      cart[itemIndex].quantity += 1;
      if (instructions.trim()) {
        cart[itemIndex].instructions = instructions.trim();
      }
    } else {
      cart.push({
        id: menuId,
        quantity: 1,
        instructions: instructions.trim() || undefined,
      });
    }

    writeCart(cart);

    if (setIsAdded) {
      setIsAdded(true);
    }
  } catch (err) {
    console.error("Failed to update cart:", err);
  }
};

export const handleUpdateCartItemQty = (
  menuId: string,
  type: "add" | "subtract",
) => {
  if (typeof window === "undefined") return;

  try {
    const cart = readCart();
    const itemIndex = cart.findIndex((item) => item.id === menuId);

    if (type === "add") {
      if (itemIndex > -1) {
        cart[itemIndex].quantity += 1;
      } else {
        cart.push({ id: menuId, quantity: 1 });
      }
    } else if (itemIndex > -1) {
      if (cart[itemIndex].quantity > 1) {
        cart[itemIndex].quantity -= 1;
      } else {
        cart.splice(itemIndex, 1);
      }
    }

    writeCart(cart);
  } catch (err) {
    console.error("Failed to update cart:", err);
  }
};

export const handleGetItemFromCart = (): CartStorageItem[] => {
  return readCart();
};
