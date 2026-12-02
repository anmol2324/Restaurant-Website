export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  cuisine: string;
  image: string;
  isRecommended: boolean;
  isVeg: boolean;
  prepTime: string;
}

export const cuisines = ["All", "North Indian", "South Indian", "Italian", "Asian", "Desserts"];

export const menuData: Dish[] = [
  {
    id: "1",
    name: "Premium Dal Makhani",
    description: "Slow-cooked black lentils enriched with churned white butter and fresh cream.",
    price: 385,
    rating: 4.9,
    cuisine: "North Indian",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800",
    isRecommended: true,
    isVeg: true,
    prepTime: "25 mins"
  },
  {
    id: "2",
    name: "Murgh Makhani (Butter Chicken)",
    description: "Tandoori grilled chicken tikkas simmered in a smooth, velvety tomato satin gravy.",
    price: 495,
    rating: 4.9,
    cuisine: "North Indian",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=800",
    isRecommended: true,
    isVeg: false,
    prepTime: "20 mins"
  },
  {
    id: "3",
    name: "Amritsari Paneer Kulcha",
    description: "Crisp, clay-oven flatbread stuffed with spiced cottage cheese, served with piquant chole.",
    price: 320,
    rating: 4.8,
    cuisine: "North Indian",
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=800",
    isRecommended: false,
    isVeg: true,
    prepTime: "15 mins"
  },
  {
    id: "4",
    name: "Ghee Roast Masala Dosa",
    description: "Golden crisp rice crepe lathered with pure aromatic ghee, stuffed with tempered potato mash.",
    price: 245,
    rating: 4.7,
    cuisine: "South Indian",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=800",
    isRecommended: false,
    isVeg: true,
    prepTime: "12 mins"
  },
  {
    id: "5",
    name: "Malabar Parotta with Chicken",
    description: "Flaky, multi-layered parottas served with a deeply spiced, coconut-infused coastal chicken gravy.",
    price: 440,
    rating: 4.8,
    cuisine: "South Indian",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=800",
    isRecommended: true,
    isVeg: false,
    prepTime: "20 mins"
  },
  {
    id: "6",
    name: "Truffle Mushroom Risotto",
    description: "Creamy Arborio rice slow-steeped with wild porcini mushrooms and shaved parmesan.",
    price: 675,
    rating: 4.6,
    cuisine: "Italian",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=800",
    isRecommended: false,
    isVeg: true,
    prepTime: "22 mins"
  },
  {
    id: "7",
    name: "Exotic Veggie Garlic Pizza",
    description: "Hand-tossed sourdough crust topped with bocconcini, roasted garlic, and seasonal greens.",
    price: 595,
    rating: 4.7,
    cuisine: "Italian",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800",
    isRecommended: true,
    isVeg: true,
    prepTime: "18 mins"
  },
  {
    id: "8",
    name: "Spicy Salmon Sushi Roll",
    description: "Fresh premium Atlantic salmon, spicy house aioli, and cucumber wrapped in seasoned vinegared rice.",
    price: 895,
    rating: 4.9,
    cuisine: "Asian",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=800",
    isRecommended: true,
    isVeg: false,
    prepTime: "15 mins"
  },
  {
    id: "9",
    name: "Chili Garlic Wok Noodles",
    description: "Wok-tossed fiery hakka noodles loaded with colorful crunchy peppers and aromatic scallions.",
    price: 365,
    rating: 4.5,
    cuisine: "Asian",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800",
    isRecommended: false,
    isVeg: true,
    prepTime: "10 mins"
  },
  {
    id: "10",
    name: "Sizzling Fudge Brownie",
    description: "Dense, rich dark chocolate brownie served on a hot iron plate, doused in warm chocolate ganache.",
    price: 295,
    rating: 4.9,
    cuisine: "Desserts",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=800",
    isRecommended: true,
    isVeg: true,
    prepTime: "10 mins"
  },
  {
    id: "11",
    name: "Shahi Tukda with Rabri",
    description: "Ghee-fried bread soaked in fragrant saffron sugar syrup, topped with thick condensed milk.",
    price: 245,
    rating: 4.8,
    cuisine: "Desserts",
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=800",
    isRecommended: false,
    isVeg: true,
    prepTime: "12 mins"
  },
  {
    id: "12",
    name: "Classic Madagascar Tiramisu",
    description: "Layered Italian dessert with espresso-dipped ladyfingers and whipped mascarpone cream.",
    price: 395,
    rating: 4.7,
    cuisine: "Desserts",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=800",
    isRecommended: false,
    isVeg: true,
    prepTime: "15 mins"
  }
];