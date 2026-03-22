import { inspect } from "node:util";
import { commandExit, commandHelp, commandMap, commandMapB, explore, commandCatch, commandInspect, commandPokedex } from "./command_exit.js";
import { CLICommand } from "./state.js";


export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
    help: {
        name: "help",
        description: "help user with ",
        callback: commandHelp,
    },
    map: {
      name: "map",
      description: "shows maps",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "prev page ",
      callback: commandMapB,
    },
    explore: {
      name: "explore",
      description: "explore",
      callback: explore,
    },
    catch: {
      name: "catch",
      description: "i dont know",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "i dont know",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: " i dont know",
      callback: commandPokedex
    }
  };
}
