import { Product } from "@/types/product";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";

export const products: Product[] = [
  {
    id: "1",
    name: "Casque Sans Fil Premium",
    description: "Casque audio haute qualité avec réduction de bruit active et jusqu'à 30 heures d'autonomie.",
    price: 1299.00,
    image: product1,
    category: "Audio",
  },
  {
    id: "2",
    name: "Montre Connectée Elite",
    description: "Montre intelligente avec suivi d'activité, notifications et design élégant en métal.",
    price: 2499.00,
    image: product2,
    category: "Accessoires",
  },
  {
    id: "3",
    name: "Enceinte Bluetooth Pro",
    description: "Enceinte portable puissante avec son 360° et résistance à l'eau IPX7.",
    price: 899.00,
    image: product3,
    category: "Audio",
  },
  {
    id: "4",
    name: "Ordinateur Portable Ultra",
    description: "Laptop performant avec processeur dernière génération, 16GB RAM et écran Full HD.",
    price: 8999.00,
    image: product4,
    category: "Informatique",
  },
  {
    id: "5",
    name: "Objectif Photo Pro",
    description: "Objectif professionnel pour photographie avec ouverture f/1.8 et stabilisation d'image.",
    price: 3499.00,
    image: product5,
    category: "Photo",
  },
  {
    id: "6",
    name: "Écouteurs Sans Fil",
    description: "Écouteurs true wireless avec étui de charge et qualité audio exceptionnelle.",
    price: 599.00,
    image: product6,
    category: "Audio",
  },
];
