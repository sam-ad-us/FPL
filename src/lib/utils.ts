import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Sort members with Captain always first
export function sortMembersWithCaptainFirst<T extends { role?: string }>(members: T[]): T[] {
  return [...members].sort((a, b) => {
    const aIsCaptain = a.role?.toLowerCase() === 'captain';
    const bIsCaptain = b.role?.toLowerCase() === 'captain';
    
    if (aIsCaptain && !bIsCaptain) return -1;
    if (!aIsCaptain && bIsCaptain) return 1;
    return 0;
  });
}
