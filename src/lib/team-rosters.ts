

export type Player = {
    name: string;
    role: string;
    avatarUrl?: string;
};

export type TeamRoster = {
    teamSlug: string;
    description: string;
    players: Player[];
};

export const teamRosters: TeamRoster[] = [
    {
        teamSlug: 'townstar11',
        description: "Town Star 11 is known for its aggressive playstyle and impeccable team coordination. Formed in early 2024, they quickly rose through the ranks, known for their signature 'blitz' strategy that overwhelms opponents in the early game. With a roster of seasoned veterans and explosive new talent, Town Star 11 is a formidable force in the league.",
        players: [
            { name: 'Alex "Captain" Mercer', role: 'Team Captain / IGL' },
            { name: 'Ben "Deadeye" Carter', role: 'AWPer' },
            { name: 'Michael "RUSH" Chen', role: 'Entry Fragger' },
            { name: 'David "Smoke" Lee', role: 'Support' },
            { name: 'Chris "Clutch" Rodriguez', role: 'Lurker' },
            { name: 'Coach Miller', role: 'Coach' },
        ]
    },
    {
        teamSlug: 'brothers11',
        description: "Brother's 11 is a team built on trust and synergy. Their members have been playing together for years, creating a deep-rooted understanding of each other's playstyles. They are masters of tactical execution and mid-round adaptations, making them one of the most consistent teams in the league.",
        players: [
            { name: 'Player One', role: 'Player' },
            { name: 'Player Two', role: 'Player' },
            { name: 'Player Three', role: 'Player' },
            { name: 'Player Four', role: 'Player' },
            { name: 'Player Five', role: 'Player' },
        ]
    },
    {
        teamSlug: 'champions11',
        description: "Champions XI is a powerhouse of raw talent and aggressive strategies. They are known for their fast-paced, high-pressure gameplay that often catches their opponents off guard. With a focus on mechanical skill, this team is always a threat in any matchup.",
        players: [
            { name: 'Player Six', role: 'Player' },
            { name: 'Player Seven', role: 'Player' },
            { name: 'Player Eight', role: 'Player' },
            { name: 'Player Nine', role: 'Player' },
            { name: 'Player Ten', role: 'Player' },
        ]
    },
    {
        teamSlug: 'rangehitter',
        description: "Range Hitter is a team of strategic masterminds. Led by their brilliant coach, they are known for their innovative strategies and deep playbook. They excel at controlling the map and out-thinking their opponents, turning every match into a chess game.",
        players: [
            { name: 'Player One', role: 'Player' },
            { name: 'Player Two', role: 'Player' },
            { name: 'Player Three', role: 'Player' },
            { name: 'Player Four', role: 'Player' },
            { name: 'Player Five', role: 'Player' },
        ]
    }
];
