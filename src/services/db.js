// Database service layer compatible with Supabase Database
// To connect to real Supabase:
// import { supabase } from './supabaseClient';
// e.g. export const fetchProducts = async () => { const { data } = await supabase.from('products').select('*'); return data; };

import { getProducts } from "../data/products";

// Helper to get from local storage or set default
const getLocalStorageData = (key, defaultData) => {
  const saved = localStorage.getItem(key);
  if (saved) return JSON.parse(saved);
  localStorage.setItem(key, JSON.stringify(defaultData));
  return defaultData;
};

const saveLocalStorageData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const db = {
  // Products Operations
  products: {
    list: () => {
      return getLocalStorageData("phenox_products", getProducts());
    },
    
    upsert: (product) => {
      const currentList = getLocalStorageData("phenox_products", getProducts());
      const existsIdx = currentList.findIndex((p) => p.id === product.id);
      
      let newList;
      if (existsIdx > -1) {
        // Edit existing
        newList = currentList.map((p) => p.id === product.id ? product : p);
      } else {
        // Add new
        newList = [product, ...currentList];
      }
      
      saveLocalStorageData("phenox_products", newList);
      return product;
    },
    
    delete: (id) => {
      const currentList = getLocalStorageData("phenox_products", getProducts());
      const newList = currentList.filter((p) => p.id !== id);
      saveLocalStorageData("phenox_products", newList);
      return id;
    }
  },

  // Orders Operations
  orders: {
    list: () => {
      return getLocalStorageData("phenox_orders", []);
    },
    
    create: (order) => {
      const currentList = getLocalStorageData("phenox_orders", []);
      const newList = [order, ...currentList];
      saveLocalStorageData("phenox_orders", newList);
      
      // Also adjust product stock in mock database
      const productsList = getLocalStorageData("phenox_products", getProducts());
      const updatedProducts = productsList.map((p) => {
        const item = order.items.find((i) => i.id === p.id);
        if (item) {
          return { ...p, stockQuantity: Math.max(0, p.stockQuantity - item.quantity) };
        }
        return p;
      });
      saveLocalStorageData("phenox_products", updatedProducts);
      
      return order;
    },
    
    updateStatus: (orderId, newStatus) => {
      const currentList = getLocalStorageData("phenox_orders", []);
      const newList = currentList.map((o) => o.orderId === orderId ? { ...o, status: newStatus } : o);
      saveLocalStorageData("phenox_orders", newList);
      return { orderId, status: newStatus };
    }
  }
};
