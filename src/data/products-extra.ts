/*
 * What the product pages need beyond the catalogue: each piece's outline for the
 * size diagram, its measurements per size option (same order as the options in
 * products.ts), and its Arabic copy.
 *
 * The measurements are working estimates taken from the size labels and photos.
 * Replace them with measured figures before the pages run as ads.
 */

import { COLLECTION_EXTRA } from "./collection";

export type Shape = "jar" | "cylinder" | "tank" | "cabinet" | "pot" | "air";

/** Centimetres. w is the width (or diameter for round vessels), d the depth where it matters. */
export interface Size { h: number; w: number; d?: number }

export interface ProductExtra {
  shape: Shape;
  sizes: Size[];
  ar: {
    name: string;
    tagline: string;
    description: string;
    variantName: string;
    options: string[];
    specs: { label: string; value: string }[];
  };
}

export const EXTRA: Record<string, ProductExtra> = {
  ...COLLECTION_EXTRA,
};

export const CATEGORY_AR: Record<string, string> = { terrarium: "تيراريوم", vivarium: "فيفاريوم", plants: "نباتات" };
export const CATEGORY_AR_PLURAL: Record<string, string> = { terrarium: "تيراريوم", vivarium: "فيفاريوم", plants: "نباتات" };
