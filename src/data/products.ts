import { COLLECTION_PLANTS, RAINFOREST } from "./collection";

export type CategorySlug = "terrarium" | "vivarium" | "plants";

export interface Category {
  slug: CategorySlug;
  name: string;
  blurb: string;
  image: string;
}

export interface Product {
  slug: string;
  name: string;
  latin?: string;
  category: CategorySlug;
  price: number;
  tagline: string;
  description: string;
  images: string[];
  variants: { name: string; options: { label: string; delta: number }[] };
  specs: { label: string; value: string }[];
  /** A short silent clip of this exact piece, shown first in the gallery. */
  video?: string;
  /** Built after the order is confirmed. Defaults to true for vivariums (the large tanks). */
  preorder?: boolean;
}

/* Jars and plants are on the shelf; the large tanks are built for each order. */
export const PREORDER_WEEKS = 2;
export const isPreorder = (p: Product) => p.preorder ?? p.category === "vivarium";
export const availabilityLabel = (p: Product) => (isPreorder(p) ? `Pre-order · ${PREORDER_WEEKS} weeks` : "Ready now");
export const availabilityLine = (p: Product) =>
  isPreorder(p)
    ? `Pre-order — built by hand for you, ready ${PREORDER_WEEKS} weeks after we confirm your order.`
    : "Ready now — delivered as soon as we confirm your order.";

const P = "/media/products";

export const categories: Category[] = [
  {
    slug: "terrarium",
    name: "Terrariums",
    blurb: "Handmade and sealed. No watering — just light. Ready now.",
    image: `${P}/terrarium-jar.jpg`,
  },
  {
    slug: "vivarium",
    name: "Vivariums",
    blurb: "Planted tanks with their own rain. Pre-order, ready in 2 weeks.",
    image: `${P}/rainforest-vivarium.jpg`,
  },
  {
    slug: "plants",
    name: "Plants",
    blurb: "Small, patterned, happy in humidity. Ready now.",
    image: "/media/plants/begonia-furia.jpg",
  },
];

/* Only real pieces: the rainforest vivarium, then the collection plants and cuttings. */
export const products: Product[] = [RAINFOREST, ...COLLECTION_PLANTS];

/* Categories that have something in them, for menus, filters and the home page. */
export const activeCategories = categories.filter((c) => products.some((p) => p.category === c.slug));

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const getRelated = (product: Product, n = 6) =>
  products.filter((p) => p.slug !== product.slug).sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category)).slice(0, n);

/* Jordanian dinar, written the way shops in Amman write it. */
export const formatPrice = (n: number) => `${n.toLocaleString("en-US")} JD`;
