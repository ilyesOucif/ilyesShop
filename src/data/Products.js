import overMB from "../assets/overcoart-m-black.png";
import overMG from "../assets/overcoart-m-grey.png";
import overWB from "../assets/overcoart-w-black.png";
import overWG from "../assets/overcoat-w-grey.png";
import hoodieMB from "../assets/hoodie-m-black.png";
import hoodieMG from "../assets/hoodie-m-grey.png";
import hoodieWB from "../assets/hoodie-w-black.png";
import hoodieWG from "../assets/hoodie-w-grey.png";
import shoesMB from "../assets/shoes-m-black.png";
import shoesMG from "../assets/shoes-m-grey.png";
import shoesWB from "../assets/shoe-w-black.png";
import shoesWG from "../assets/shoe-w-grey.png";
import shirtMB from "../assets/shirt-m-black.png";
import shirtMG from "../assets/shirt-m-grey.png";
import shirtWB from "../assets/shirt-w-black.png";
import shirtWG from "../assets/shirt-w-grey.png";

const products = [
  // 🧥 OVERCOATS
  {
    id: 1,
    PName : 'overcoat',
    price: 18000,
    color: "black",
    category: "men",
    score: 4.5,
    imglink: overMB
  },
  {
    id: 2,
    PName : 'overcoat',
    price: 18000,
    color: "gray",
    category: "men",
    score: 4.3,
    imglink:overMG
  },
  {
    id: 3,
    PName : 'overcoat',
    price: 17500,
    color: "black",
    category: "women",
    score: 4.6,
    imglink: overWB
  },
  {
    id: 4,
    PName : 'overcoat',
    price: 17500,
    color: "gray",
    category: "women",
    score: 4.4,
    imglink: overWG
  },

  // 👕 HOODIES
  {
    id: 5,
    PName : 'hoodie',
    price: 6500,
    color: "black",
    category: "men",
    score: 4.2,
    imglink:hoodieMB
  },
  {
    id: 6,
    PName : 'hoodie',
    price: 6500,
    color: "gray",
    category: "men",
    score: 4.8,
    imglink: hoodieMG
  },
  {
    id: 7,
    PName : 'hoodie',
    price: 6200,
    color: "black",
    category: "women",
    score: 4.4,
    imglink: hoodieWB
  },
  {
    id: 8,
    PName : 'hoodie',
    price: 6200,
    color: "gray",
    category: "women",
    score: 4.3,
    imglink: hoodieWG
  },

  // 👟 SHOES
  {
    id: 9,
    PName : 'shoes',
    price: 14000,
    color: "black",
    category: "men",
    score: 4.6,
    imglink: shoesMB
  },
  {
    id: 10,
    PName : 'shoes',
    price: 14000,
    color: "gray",
    category: "men",
    score: 4.5,
    imglink: shoesMG
  },
  {
    id: 11,
    PName : 'shoes',
    price: 13500,
    color: "black",
    category: "women",
    score: 4.3,
    imglink: shoesWB
  },
  {
    id: 12,
    PName : 'shoes',
    price: 13500,
    color: "gray",
    category: "women",
    score: 4.9,
    imglink: shoesWG
  },

  // 👔 SHIRTS
  {
    id: 13,
    PName : 'shirts',
    price: 4200,
    color: "black",
    category: "men",
    score: 4.1,
    imglink: shirtMB
  },
  {
    id: 14,
    PName : 'shirts',
    price: 4200,
    color: "gray",
    category: "men",
    score: 4.0,
    imglink: shirtMG
  },
  {
    id: 15,
    PName : 'shirts',
    price: 4000,
    color: "black",
    category: "women",
    score: 4.3,
    imglink: shirtWB
  },
  {
    id: 16,
    PName : 'shirts',
    price: 4000,
    color: "gray",
    category: "women",
    score: 4.2,
    imglink:shirtWG
  }
];

export default products;
