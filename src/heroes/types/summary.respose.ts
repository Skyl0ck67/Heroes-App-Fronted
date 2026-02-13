import type { EstHero } from "./summary.interface";

export interface SummaryResponse {
  totalHeroes:   number;
  strongestHero: EstHero;
  smartestHero:  EstHero;
  heroCount:     number;
  villainCount:  number;
}