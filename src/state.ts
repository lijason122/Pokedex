import { type CLICommand, getCommands } from "./command.js";
import { createInterface, type Interface } from "readline";

export interface State {
    rl: Interface;
    commands: Record<string, CLICommand>;
}

export function initState(): State {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > "
    });


    return {
        rl,
        commands: getCommands(),
    };
}

