import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2/location-area";
  private cache: Cache;
  constructor(cacheInterval: number) {
    this.cache = new Cache(cacheInterval)
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    let url;
    if (!pageURL){
      url = PokeAPI.baseURL;
    }
    else {
      url = pageURL;
    }
    const cached = this.cache.get<ShallowLocations>(url);
    if (cached) {
      return cached;
    }
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }
    const result: ShallowLocations = await response.json();
    this.cache.add(url, result);
    return result;
    }
   
  async fetchLocation(locationName: string): Promise<Location> {
    let url = `https://pokeapi.co/api/v2/location-area/${locationName}`;
    const cached = this.cache.get<Location>(url);
    if (cached) {
      return cached;
    }
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }
    const result: Location = await response.json();
    this.cache.add(url, result);
    return result;
    }
  async  fetchPokemon(pokemon_name: string): Promise<Pokemon> {
    let url = `https://pokeapi.co/api/v2/pokemon/${pokemon_name}`;
    const cached = this.cache.get<Pokemon>(url);
    if (cached) {
      return cached;
    }
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }
    const result: Pokemon = await response.json();
    this.cache.add(url, result);
    return result;
    }
}

export type ShallowLocations = {
  "count": number;
  "next": string | null;
  "previous": string | null;
  "results": 
    { "name": string, "url": string}[];
};

export type Location = {
  "name": string;
  "id": number;
  "pokemon_encounters": PokemonEncounter[];
};

type PokemonEncounter = {
    pokemon: Pokemon;
};

export type Pokemon = {
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  stats: {
    base_stat: number;
    stat: {
      name: string;
      url: string;
    };
  }[];
  types: {
    type: {
      name: string,
      url: string,
    },
  }[];
};