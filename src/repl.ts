import { createInterface, ReadLine, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { stdin, stdout } from 'node:process';
import { State } from './state.js';
import { PokeAPI, ShallowLocations } from "./pokeapi.js";

export function initState(): State {
    const readline = createInterface(stdin, stdout);
    const commands = getCommands();
    const pokeapi = new PokeAPI(5 * 1000);
    const nextLocationsURL = null;
    const prevLocationsURL = null;
    const caughtPokemon = {};
    const state: State = {
        readline,
        commands,
        pokeapi,
        nextLocationsURL,
        prevLocationsURL,
        caughtPokemon
    }
    return state;
}

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((word) => word !== "");
}

export async function startREPL(state: State): Promise<void>{
    state.readline.prompt();
    state.readline.on("line", (input) => {
        const cleanedInput = cleanInput(input);
        if (cleanedInput.length <= 0) {
           state.readline.prompt();
           return; 
        } 
        const commands = state.commands;
        const command = commands[cleanedInput[0]];
        if (command) {
            command.callback(state, ...cleanedInput.slice(1));
            state.readline.prompt();
        } else {
           console.log("Unknown command");
           state.readline.prompt();
        }
    });
}

