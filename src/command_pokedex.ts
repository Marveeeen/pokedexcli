import { State } from "./state";

export async function commandPokedex(state: State) {
  const pokemons = Object.keys(state.caughtPokemon);

  if (pokemons.length === 0) {
    throw new Error("you have not caught any pokemon");
  }

  console.log("Your Pokedex:");
  for (const pokemon of pokemons) {
    console.log(` - ${pokemon}`);
  }
}
