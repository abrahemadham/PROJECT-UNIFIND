
import type { Item } from "./itemData";

export const campusImage = "https://lh3.googleusercontent.com/aida/ALJJyrAsLPmLwH5EyJiQ1yRogRtvxLlkFqvtsxS-73qCoHH3QF-3MgUDeRCkhg1Iy88JzfpIClr9FPgo598-wCDJQSwxup3vJVTeBLF3LVCp4CO8hzVSLLw0hc15PriLxdWg06Xy1uXkdxH5uevDQMStywW6cX2fHMjyR8ClAQI0yVaFEO0HtCujLX3M1ErrXPeiWWGuNEgEB0-Q_EJJc3vFtoLVj2ES9xxtEK3TaFdafpjTYsyu76I";

export const backpack: Item = {
    id: 1,
    title: "Navy Canvas Backpack",
    description: "Medium navy canvas backpack with a brass front zipper and a small Engineering Society keychain attached to the side strap. Contains a spiral notebook and blue pencil case.",
    category: "Bags & Backpacks",
    type: "Lost",
    location: "Main Science Library, 2nd Floor",
    date: "Dec 05, 2026",
   imageUrl: "/images/canvas_backpack.webp",
    contactName: "Layla Al-Mansoor",
    contactEmail: "l.almansoor@university.edu"
};

export const laptop: Item = {
    id: 2,
    title: "Silver MacBook Pro 14\"",
    description: "Silver 14-inch laptop in a clear protective shell, left near the coffee bar.",
    category: "Electronics",
    type: "Found",
    location: "Engineering Cafe, Table 4",
    date: "Dec 06, 2026",
   imageUrl: "/images/silver_laptop.webp",
    contactName: "Omar Haddad",
    contactEmail: "o.haddad@university.edu"
};

export const keys: Item = {
    id: 3,
    title: "Dorm & Bike Keys on Lanyard",
    description: "Two brass dorm keys and a silver U-lock key on a forest green lanyard.",
    category: "Keys & ID Cards",
    type: "Found",
    location: "North Quad Stone Bench",
    date: "Dec 06, 2026",
   imageUrl: "/images/keys_on_lanyard.webp",
    contactName: "Sara Khalil",
    contactEmail: "s.khalil@university.edu"
};
