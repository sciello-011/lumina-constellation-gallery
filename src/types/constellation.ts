export interface Constellation {
  id: string; name: string; english_name: string;
  hemisphere: string | null; season: string | null; main_stars: string[];
  description: string; history: string; mythology: string; facts: string[];
  illustration: string; featured: boolean;
}
export interface Star { id: string; constellation_id: string; name: string; ra: string; dec: string; magnitude: number }
export interface Connection { constellation_id: string; connections: [string, string][] }
