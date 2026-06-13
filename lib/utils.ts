import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Combineer Tailwind-klassen veilig (clsx + tailwind-merge). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
