import type { Item } from "../Data/itemData";

export type NewItem = Omit<Item, "id">;

const API_URL = "https://6b20322a1cafc5cf6f049a6e.mockapi.io/api/v1/items";

async function readResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`API request failed (${response.status})`);
  }
  return (await response.json()) as T;
}

export async function getItems(): Promise<Item[]> {
  return readResponse<Item[]>(await fetch(API_URL));
}

export async function getItemById(id: string | number): Promise<Item> {
  return readResponse<Item>(await fetch(`${API_URL}/${encodeURIComponent(String(id))}`));
}

export async function createItem(item: NewItem): Promise<Item> {
  return readResponse<Item>(await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item),
  }));
}

export async function deleteItem(id: string | number): Promise<void> {
  const response = await fetch(`${API_URL}/${encodeURIComponent(String(id))}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error(`Failed to delete item (${response.status})`);
  }
}
