// repl.js actually refers to repl.ts
import { startREPL } from "./repl.js";
import { initState } from "./repl.js";
function main() {
  startREPL(initState());
}

main();