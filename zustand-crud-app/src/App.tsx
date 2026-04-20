import { useState } from "react";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";

type Item = {
  id: string;
  title: string;
  description: string;
};

function App() {
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Zustand CRUD App
        </h1>

        {/*  Form */}
        <ItemForm
          key={editingItem?.id || "new"}
          editingItem={editingItem}
          setEditingItem={setEditingItem}
        />

        {/*  List */}
        <ItemList setEditingItem={setEditingItem} />
      </div>
    </div>
  );
}

export default App;