// In a real application, this would be a database.
// For now, we'll use an in-memory store to simulate data persistence across requests.

import { teamMembers as initialTeamMembers } from './data';
import type { ImagePlaceholder } from './placeholder-images';

type Team = {
    name: string;
    slug: string;
    role: string;
    image?: ImagePlaceholder;
};

// Start with the initial data
let teams: Team[] = [...initialTeamMembers];

export function getTeams(): Team[] {
  return teams;
}

export function addTeam(team: Team): void {
  // Prevent duplicates
  if (!teams.find(t => t.slug === team.slug)) {
    teams.push(team);
  }
}

export function updateTeam(slug: string, updatedData: Partial<Omit<Team, 'slug'>>): void {
    const teamIndex = teams.findIndex(t => t.slug === slug);
    if (teamIndex !== -1) {
        const originalTeam = teams[teamIndex];
        
        // Create the new slug from the new name if it exists, otherwise keep the old one
        const newSlug = updatedData.name ? updatedData.name.toLowerCase().replace(/\s+/g, '-') : originalTeam.slug;

        teams[teamIndex] = {
            ...originalTeam,
            ...updatedData,
            slug: newSlug // Update the slug
        };

        // If the slug has changed, we might need to handle redirections or update links.
        // For now, we just update it.
    }
}

export function resetTeams(): void {
    teams = [...initialTeamMembers];
}
