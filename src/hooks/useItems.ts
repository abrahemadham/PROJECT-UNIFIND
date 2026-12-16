import { useEffect, useState } from "react";
import type { Item } from "../Data/itemData";
import { getItems } from "../services/itemService";

export function useItems() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadItems() {
      try {
        const data = await getItems();
        setItems(data);
      } catch {
        setError("Could not load items. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadItems();
  }, []);

  return { items, loading, error };
}
