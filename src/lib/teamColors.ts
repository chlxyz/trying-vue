const TEAM_COLORS: Record<string, string> = {
  'Mercedes-AMG PETRONAS F1 Team': '#27F4D2',
  'Scuderia Ferrari': '#E8002D',
  'Red Bull Racing': '#3671C6',
  'McLaren Formula 1 Team': '#FF8000',
  'Visa Cash App Racing Bulls': '#6692FF',
  'Alpine F1 Team': '#FF87BC',
  'MoneyGram Haas F1 Team': '#B6BABD',
  'Audi F1 Team': '#F50537',
  'Atlassian Williams F1 Team': '#64C4FF',
  'Aston Martin Aramco F1 Team': '#229971',
  'Cadillac Formula 1 Team': '#D4AF37',
}

export function teamColor(name: string) {
  return TEAM_COLORS[name] ?? '#52525b'
}
