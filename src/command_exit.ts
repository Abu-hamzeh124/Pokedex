import { State } from "./state.js";

export async function commandExit(state: State): Promise<void> {
    console.log("Closing the Pokedex... Goodbye!");
    state.readline.close();
    process.exit(0);
};

export async function commandHelp(state: State): Promise<void> {
    console.log(`Welcome to the Pokedex!
Usage:`);
    for ( let command of Object.values(state.commands)) {
        console.log(`${command.name}: ${command.description}`);
    }
}

export async function commandMap(state: State): Promise<void>{
    const resp = await state.pokeapi.fetchLocations(state.nextLocationsURL ?? undefined);
    for (let i of resp.results) {
        console.log(i.name);
    }
    state.nextLocationsURL = resp.next;
    state.prevLocationsURL = resp.previous;
}
export async function commandMapB(state: State): Promise<void>{
    if (!state.prevLocationsURL){
        console.log("you're on the first page");
        return;
    }
    const resp = await state.pokeapi.fetchLocations(state.prevLocationsURL);
    for (let i of resp.results) {
        console.log(i.name);
    }
    state.nextLocationsURL = resp.next;
    state.prevLocationsURL = resp.previous;
}
export async function explore(state: State, location: string): Promise<void> {
    const resp = await state.pokeapi.fetchLocation(location);
    console.log(`Exploring ${location}...`);
    console.log("Found Pokemon:");
    for (let i of resp.pokemon_encounters) {
        console.log(` - ${i.pokemon.name}`);
    }
}
export async function commandCatch(state: State, name: string) {
    console.log(`Throwing a Pokeball at ${name}...`);
    const result = await state.pokeapi.fetchPokemon(name);
    const experience = result.base_experience;
    const chance: number = Math.random();
    if (chance < experience / 608){
        console.log(`${name} escaped!`);
    }
    else {
        console.log(`${name} was caught!`);
        state.caughtPokemon[name] = result;
    }
}
export async function commandInspect(state: State, pokemon_name: string) {
    if (!state.caughtPokemon[pokemon_name]) {
        console.log("You haven't caught the pokemon yet!")
    } else {
        console.log("Name:", state.caughtPokemon[pokemon_name].name);
        console.log("Height:", state.caughtPokemon[pokemon_name].height);
        console.log("Weight:", state.caughtPokemon[pokemon_name].weight);
        console.log("Stats:")
        for (let statInfo of state.caughtPokemon[pokemon_name].stats) {
            console.log(`  -${statInfo.stat.name}: ${statInfo.base_stat}`);
        };
        console.log("Types:");
        for (let TypeInfo of state.caughtPokemon[pokemon_name].types) {
            console.log(`  - ${TypeInfo.type.name}`);
        };
    }   
}

export async function commandPokedex(state: State) {
    console.log("Your Pokedex:");
    for (let i in state.caughtPokemon) {
        console.log(` - ${i}`);
    }
}