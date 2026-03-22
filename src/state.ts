import { Interface } from "readline";
import { PokeAPI, Pokemon } from "./pokeapi.js";
export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
    readline: Interface;
    commands: Record<string, CLICommand>;
    pokeapi: PokeAPI;
    nextLocationsURL: string | null;
    prevLocationsURL: string | null;
    caughtPokemon: Record<string, Pokemon>;
};

