import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";


type Item = {
  id: string;
  title: string;
  description: string;
};


type Store = {
  items: Item[];

  addItem: (item: Item) => void;
  updateItem: (id: string, updatedItem: Item) => void;
  deleteItem: (id: string) => void;
};

//  Zustand Store with Middleware
export const useStore = create<Store>()(
  devtools(
    persist(
      (set) => ({
        items: [],

        //  Add Item
        addItem: (item) =>
          set(
            (state) => ({
              items: [...state.items, item],
            }),
            false,
            "addItem"
          ),

        //  Update Item
        updateItem: (id, updatedItem) =>
          set(
            (state) => ({
              items: state.items.map((item) =>
                item.id === id ? updatedItem : item
              ),
            }),
            false,
            "updateItem"
          ),

        //  Delete Item
        deleteItem: (id) =>
          set(
            (state) => ({
              items: state.items.filter((item) => item.id !== id),
            }),
            false,
            "deleteItem"
          ),
      }),
      {
        name: "zustand-crud-storage", 
      }
    )
  )
);