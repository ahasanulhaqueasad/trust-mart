import { useEffect, useState } from "react";
import CartContext from "./cartContext";

const CART_STORAGE_KEY = "trust-mart-cart";

const getInitialCart = () => {
  try {
    if (typeof window === "undefined") return [];

    const savedCart = localStorage.getItem(CART_STORAGE_KEY);

    if (!savedCart) return [];

    const parsedCart = JSON.parse(savedCart);

    if (!Array.isArray(parsedCart)) return [];

    return parsedCart
      .filter((item) => item && item.id != null)
      .map((item) => ({
        ...item,
        quantity:
          Number.isInteger(Number(item.quantity)) && Number(item.quantity) > 0
            ? Number(item.quantity)
            : 1,
      }));
  } catch (error) {
    console.error("Cart loading failed:", error);
    return [];
  }
};

const getStock = (product) => {
  const stock = Number(product?.stock);

  return Number.isInteger(stock) && stock >= 0 ? stock : 0;
};

const getMinimumQuantity = (product) => {
  if (!product?.isWholesale) return 1;

  const minimum = Number(product.minOrder);

  return Number.isInteger(minimum) && minimum > 0 ? minimum : 1;
};

const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(getInitialCart);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (error) {
      console.error("Cart saving failed:", error);
    }
  }, [cartItems]);

  const addToCart = (product, quantity = 1) => {
    if (!product || product.id == null) return false;

    const requestedQuantity = Number(quantity);
    const stock = getStock(product);
    const minimumQuantity = getMinimumQuantity(product);

    if (
      !Number.isInteger(requestedQuantity) ||
      requestedQuantity < minimumQuantity ||
      stock < minimumQuantity
    ) {
      return false;
    }

    const existingItem = cartItems.find(
      (item) => String(item.id) === String(product.id),
    );

    const currentQuantity = existingItem
      ? Number(existingItem.quantity) || 0
      : 0;

    if (currentQuantity + requestedQuantity > stock) {
      return false;
    }

    setCartItems((currentItems) => {
      const existing = currentItems.find(
        (item) => String(item.id) === String(product.id),
      );

      if (existing) {
        return currentItems.map((item) =>
          String(item.id) === String(product.id)
            ? {
                ...item,
                ...product,
                quantity: item.quantity + requestedQuantity,
              }
            : item,
        );
      }

      return [
        ...currentItems,
        {
          ...product,
          quantity: requestedQuantity,
        },
      ];
    });

    return true;
  };

  const removeFromCart = (productId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => String(item.id) !== String(productId)),
    );
  };

  const updateQuantity = (productId, quantity) => {
    const requestedQuantity = Number(quantity);

    if (!Number.isInteger(requestedQuantity) || requestedQuantity < 1) {
      return false;
    }

    const existingItem = cartItems.find(
      (item) => String(item.id) === String(productId),
    );

    if (!existingItem) return false;

    const stock = getStock(existingItem);
    const minimumQuantity = getMinimumQuantity(existingItem);

    if (requestedQuantity < minimumQuantity || requestedQuantity > stock) {
      return false;
    }

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        String(item.id) === String(productId)
          ? { ...item, quantity: requestedQuantity }
          : item,
      ),
    );

    return true;
  };

  const clearCart = () => setCartItems([]);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = cartItems.reduce((total, item) => {
    const price = Number(item.price);

    return total + (Number.isFinite(price) ? price : 0) * item.quantity;
  }, 0);

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    cartTotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartProvider;
