
import type { Item } from "../Data/itemData";

export type NewItem = Omit<Item, "id">;

export async function createItem(item: NewItem): Promise<Item> {
  const response = await fetch("YOUR_API_URL", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(item),
  });

  if (!response.ok) {
    throw new Error("Failed to submit report");
  }

  const result: Item = await response.json();

  return result;
}
