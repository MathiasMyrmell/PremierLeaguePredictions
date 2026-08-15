import { Team } from "@/lib/types";

// The 20 clubs competing in the 2026/27 Premier League season.
export const teams: Team[] = [
  { id: "arsenal", name: "Arsenal", aliases: ["Arsenal FC"] },
  { id: "aston-villa", name: "Aston Villa", aliases: ["Aston Villa FC"] },
  { id: "bournemouth", name: "Bournemouth", aliases: ["AFC Bournemouth"] },
  { id: "brentford", name: "Brentford", aliases: ["Brentford FC"] },
  { id: "brighton", name: "Brighton & Hove Albion", aliases: ["Brighton", "Brighton Hove Albion FC"] },
  { id: "chelsea", name: "Chelsea", aliases: ["Chelsea FC"] },
  { id: "coventry", name: "Coventry City", aliases: ["Coventry City FC"] },
  { id: "crystal-palace", name: "Crystal Palace", aliases: ["Crystal Palace FC"] },
  { id: "everton", name: "Everton", aliases: ["Everton FC"] },
  { id: "fulham", name: "Fulham", aliases: ["Fulham FC"] },
  { id: "hull", name: "Hull City", aliases: ["Hull City AFC", "Hull City FC"] },
  { id: "ipswich", name: "Ipswich Town", aliases: ["Ipswich Town FC"] },
  { id: "leeds", name: "Leeds United", aliases: ["Leeds United FC"] },
  { id: "liverpool", name: "Liverpool", aliases: ["Liverpool FC"] },
  { id: "man-city", name: "Manchester City", aliases: ["Man City", "Manchester City FC"] },
  { id: "man-utd", name: "Manchester United", aliases: ["Man Utd", "Man United", "Manchester United FC"] },
  { id: "newcastle", name: "Newcastle United", aliases: ["Newcastle United FC"] },
  { id: "nottm-forest", name: "Nottingham Forest", aliases: ["Nott'm Forest", "Nottingham Forest FC"] },
  { id: "sunderland", name: "Sunderland", aliases: ["Sunderland AFC"] },
  { id: "spurs", name: "Tottenham Hotspur", aliases: ["Spurs", "Tottenham", "Tottenham Hotspur FC"] },
];

export function getTeam(id: string): Team | undefined {
  return teams.find((team) => team.id === id);
}
