import { createContext, useState, useEffect } from "react";
import { db } from "../services/db";

export const CartContext = createContext();

export function CartProvider({ children }) {
  // Products and Orders from our DB service layer
  const [products, setProducts] = useState(() => db.products.list());
  const [orders, setOrders] = useState(() => db.orders.list());

  // Cart and Wishlist from localStorage (since these are client-specific states)
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("phenox_cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("phenox_wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  // Sync client-side states to localStorage
  useEffect(() => {
    localStorage.setItem("phenox_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("phenox_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Product CRUD (Admin Dashboard actions) - calls database service
  const addProduct = (newProduct) => {
    db.products.upsert(newProduct);
    setProducts(db.products.list());
  };

  const editProduct = (updatedProduct) => {
    db.products.upsert(updatedProduct);
    setProducts(db.products.list());
  };

  const deleteProduct = (id) => {
    db.products.delete(id);
    setProducts(db.products.list());
  };

  // Cart actions
  const addToCart = (product, size, color, quantity = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.id === product.id &&
          item.size === size &&
          item.color.hex === color.hex
      );

      if (existingIndex > -1) {
        const newCart = [...prev];
        newCart[existingIndex].quantity += quantity;
        return newCart;
      } else {
        return [
          ...prev,
          {
            cartItemId: `${product.id}-${size}-${color.hex}-${Date.now()}`,
            id: product.id,
            name: product.name,
            price: product.price,
            originalPrice: product.originalPrice,
            imageUrl: product.imageUrl,
            category: product.category,
            size,
            color,
            quantity,
            stockQuantity: product.stockQuantity,
          },
        ];
      }
    });
  };

  const removeFromCart = (cartItemId) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const updateCartQuantity = (cartItemId, newQuantity) => {
    if (newQuantity < 1) return;
    setCart((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist actions
  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  const moveToCart = (product, size, color) => {
    addToCart(product, size, color, 1);
    setWishlist((prev) => prev.filter((item) => item.id !== product.id));
  };

  // Place simulated order through DB service
  const placeOrder = (orderDetails) => {
    const newOrder = {
      orderId: `PHX-${Math.floor(100000 + Math.random() * 900000)}`,
      ...orderDetails,
      status: "Processing",
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    };
    
    // Save to simulated database
    db.orders.create(newOrder);
    
    // Update local state by reading back from DB service
    setOrders(db.orders.list());
    setProducts(db.products.list());
    clearCart();
    
    return newOrder;
  };

  const updateOrderStatus = (orderId, newStatus) => {
    db.orders.updateStatus(orderId, newStatus);
    setOrders(db.orders.list());
  };

  return (
    <CartContext.Provider
      value={{
        products,
        cart,
        wishlist,
        orders,
        addProduct,
        editProduct,
        deleteProduct,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        moveToCart,
        placeOrder,
        updateOrderStatus,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
