export type Difficulty = "Beginner" | "Gemiddeld" | "Gevorderd";

export interface Branch {
  /** URL-vriendelijke identifier, gebruikt in /tak/[slug] */
  slug: string;
  /** Volgnummer (01–08) voor de visuele index */
  index: number;
  /** Naam van de tak / inkomstenmethode */
  name: string;
  /** Korte, pakkende ondertitel */
  tagline: string;
  difficulty: Difficulty;
  /** Inkomstenbereik per maand, los van het euroteken */
  income: { min: number; max: number };
  /** Tijd tot eerste inkomsten, mensvriendelijk geformuleerd */
  timeToIncome: string;
  /** Eén alinea introductie op de detailpagina */
  intro: string;
  /** Concrete stappen om te beginnen */
  steps: string[];
  /** Eerlijke voor- en nadelen */
  pros: string[];
  cons: string[];
  /** Voor wie deze tak het beste past */
  bestFor: string;
  /** Accentkleur-hint (hex) gebruikt in subtiele gradients */
  accent: string;
}

export interface StatItem {
  value: number;
  /** Achtervoegsel zoals "%" of leeg */
  suffix?: string;
  /** Voorvoegsel zoals "€" of leeg */
  prefix?: string;
  label: string;
}
