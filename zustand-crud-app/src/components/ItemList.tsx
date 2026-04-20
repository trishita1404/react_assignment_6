import { useStore } from "../store/useStore";

type Item = {
  id: string;
  title: string;
  description: string;
};

type Props = {
  setEditingItem: (item: Item | null) => void;
};

const ItemList = ({ setEditingItem }: Props) => {
  const { items, deleteItem } = useStore();

  if (items.length === 0) {
    return (
      <p className="text-center text-gray-500">
        No items yet. Add something 🚀
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {items.map((item) => (
        <div
          key={item.id}
          className="bg-white shadow-md rounded-xl p-4"
        >
          <h3 className="text-lg font-semibold">{item.title}</h3>
          <p className="text-gray-600 mb-3">{item.description}</p>

          <div className="flex gap-2">
            <button
              onClick={() => setEditingItem(item)}
              className="bg-yellow-500 text-white px-3 py-1 rounded-lg"
            >
              Edit
            </button>

            <button
              onClick={() => deleteItem(item.id)}
              className="bg-red-500 text-white px-3 py-1 rounded-lg"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ItemList;