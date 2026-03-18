import { create } from 'zustand';
import { persist } from 'zustand/middleware';  

const useStore = create(
  persist(  
    (set) => ({
      cart: [],
      wishlist: [],

      addToCart: (product) => set((state) => {
        const existingItem = state.cart.find((item) => item.id === product.id);
        if (existingItem) {
          return {
            cart: state.cart.map((item) =>
              item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ),
          };
        }
        return { cart: [...state.cart, { ...product, quantity: 1 }] };
      }),

      removeFromCart: (productId) => set((state) => ({
        cart: state.cart.filter((item) => item.id !== productId),
      })),

      toggleWishlist: (product) => set((state) => {
        const isExist = state.wishlist.find((item) => item.id === product.id);
        if (isExist) {
          return { wishlist: state.wishlist.filter((item) => item.id !== product.id) };
        }
        return { wishlist: [...state.wishlist, product] };
      }),
    }),
    {
      name: 'bookly-storage',  
    }
  )
);

export default useStore;