import type { Item } from "../Data/itemData";

export type NewItem = Omit<Item, "id">;
export type SiteAssetKey = "campus" | "report" | "search" | "contact";

export type SiteAsset = {
  id: string;
  recordType: "siteAsset";
  title: string;
  imageUrl: string;
};

const API_URL = "https://6b20322a1cafc5cf6f049a6e.mockapi.io/api/v1/items";

async function readResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`API request failed (${response.status})`);
  }
  return (await response.json()) as T;
}

type ApiRecord = Item & { recordType?: "item" | "siteAsset" };

export async function getItems(): Promise<Item[]> {
  const records = await readResponse<ApiRecord[]>(await fetch(API_URL));
  return records.filter((record) => record.recordType !== "siteAsset");
}

export async function getSiteAssets(): Promise<SiteAsset[]> {
  const records = await readResponse<Array<SiteAsset | ApiRecord>>(await fetch(API_URL));
  return records.filter(
    (record): record is SiteAsset => "recordType" in record && record.recordType === "siteAsset",
  );
}

export async function getItemById(id: string | number): Promise<Item> {
  const record = await readResponse<ApiRecord>(
    await fetch(`${API_URL}/${encodeURIComponent(String(id))}`),
  );
  if (record.recordType === "siteAsset") {
    throw new Error("The requested record is a site asset, not an item.");
  }
  return record;
}

export async function createItem(item: NewItem): Promise<Item> {
  return readResponse<Item>(await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...item, recordType: "item" }),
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
