// The towns clients come from, written for search engines and AI assistants.
// Each one points at its reference page, so there's no doubt which Fair Oaks or Roseville is meant.
import { cities } from './site';

export const cityRef = (name: string) => ({
  '@type': 'City',
  name,
  sameAs: `https://en.wikipedia.org/wiki/${name.replace(/ /g, '_')},_California`,
  containedInPlace: { '@type': 'State', name: 'California' },
});

/** Fair Oaks first, then the nine nearby towns. */
export const allCities = ['Fair Oaks', ...cities].map(cityRef);
