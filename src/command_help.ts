import { State } from "./state.js";

export function commandHelp(state: State) {
  console.log("Welcome to the Pokedex!");
  console.log("Usage: \n");
  for (const [name, cmd] of Object.entries(state.commands)) {
    console.log(`${name}: ${cmd.description}`);
  }
};


