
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
export async function getItems(): Promise<Item[]> {

    const response = await fetch(
        "https://mocki.io/v1/748ef79f-0f9b-49c0-b5b8-9074980aeb24"
    );

    if (!response.ok) {
        throw new Error("Failed to load items");
    }

    const items: Item[] = await response.json();

    return items;
}
