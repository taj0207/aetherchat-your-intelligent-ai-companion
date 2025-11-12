import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
export function generateTitle(message: string): string {
  const cleanedMessage = message.trim().replace(/\s+/g, ' ');
  const words = cleanedMessage.split(' ');
  // Take the first 5 words
  let title = words.slice(0, 5).join(' ');
  // If it's still too long, truncate it
  if (title.length > 40) {
    title = title.substring(0, 37) + '...';
  }
  // If the original message was short, just use it
  if (cleanedMessage.length <= 40) {
    title = cleanedMessage;
  }
  // Capitalize the first letter
  return title.charAt(0).toUpperCase() + title.slice(1);
}