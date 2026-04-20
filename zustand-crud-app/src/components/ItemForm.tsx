import { useState } from "react";
import { useStore } from "../store/useStore";

type Item = {
  id: string;
  title: string;
  description: string;
};

type Props = {
  editingItem: Item | null;
  setEditingItem: (item: Item | null) => void;
};

const ItemForm = ({ editingItem, setEditingItem }: Props) => {
  const { addItem, updateItem } = useStore();

  // ✅ Initialize directly from props (no useEffect needed)
  const [title, setTitle] = useState(editingItem?.title || "");
  const [description, setDescription] = useState(
    editingItem?.description || ""
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) return;

    if (editingItem) {
      updateItem(editingItem.id, {
        id: editingItem.id,
        title,
        description,
      });
      setEditingItem(null);
    } else {
      addItem({
        id: Date.now().toString(),
        title,
        description,
      });
    }

    // reset form
    setTitle("");
    setDescription("");
  };

  return (
    <div className="bg-white shadow-md rounded-xl p-6 mb-6">
      <h2 className="text-xl font-semibold mb-4">
        {editingItem ? "Edit Item" : "Add Item"}
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Title"
          className="border p-2 rounded-lg"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description"
          className="border p-2 rounded-lg"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          type="submit"
          className={`text-white py-2 rounded-lg ${
            editingItem ? "bg-yellow-500" : "bg-blue-500"
          }`}
        >
          {editingItem ? "Update Item" : "Add Item"}
        </button>
      </form>
    </div>
  );
};

export default ItemForm;