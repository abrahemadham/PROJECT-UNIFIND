export type Item = {
  id: number;
  title: string;
  description: string;
  category: string;
  type: "Lost" | "Found";
  location: string;
  date: string;
  imageUrl: string;
  contactName: string;
  contactEmail: string;
};