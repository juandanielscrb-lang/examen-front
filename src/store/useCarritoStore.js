
import { create } from 'zustand';

// Hook de Zustand que expone el arreglo "productos" y las acciones de la canasta
export const useCarritoStore = create((set) => ({
  productos: [],

  // Acción de Zustand: agrega un producto o suma 1 a su cantidad si ya existe
  agregarProducto: (producto) =>
    set((state) => {
      const existe = state.productos.find((p) => p.id === producto.id);

      if (existe) {
        return {
          productos: state.productos.map((p) =>
            p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p
          ),
        };
      }

      return {
        productos: [...state.productos, { ...producto, cantidad: 1 }],
      };
    }),

  // Acción de Zustand: incrementa en 1 la cantidad del producto indicado
  sumarCantidad: (id) =>
    set((state) => ({
      productos: state.productos.map((p) =>
        p.id === id ? { ...p, cantidad: p.cantidad + 1 } : p
      ),
    })),

  // Acción de Zustand: resta 1 a la cantidad y elimina el producto si llega a 0
  restarCantidad: (id) =>
    set((state) => ({
      productos: state.productos
        .map((p) => (p.id === id ? { ...p, cantidad: p.cantidad - 1 } : p))
        .filter((p) => p.cantidad > 0),
    })),

  // Acción de Zustand: elimina por completo un producto según su id
  eliminarProducto: (id) =>
    set((state) => ({
      productos: state.productos.filter((p) => p.id !== id),
    })),

  // Acción de Zustand: vacía todos los productos de la canasta
  vaciarCarrito: () => set({ productos: [] }),
}));

export default useCarritoStore;