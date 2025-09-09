# Pokedex CLI

A command-line Pokedex application written in TypeScript. Explore, catch, and inspect Pokémon using the [PokeAPI](https://pokeapi.co/).

## Features

- Browse Pokémon locations and explore them
- Catch Pokémon and build your own Pokedex
- Inspect caught Pokémon for stats and types
- Simple REPL interface with helpful commands
- Caching for efficient API usage

## Installation

1. Clone the repository:

   ```sh
   git clone https://github.com/yourusername/pokedexcli.git
   cd pokedexcli
   ```

2. Install dependencies:
   ```sh
   npm install
   ```

## Usage

### Build

```sh
npm run build
```

### Start

```sh
npm start
```

### Development

```sh
npm run dev
```

## Commands

- `help` — Displays a help message
- `exit` — Exit the Pokedex
- `map` — Get the next page of locations
- `mapb` — Get the previous page of locations
- `explore <location_name>` — Explore a specific location
- `catch <pokemon_name>` — Catch a Pokémon by name
- `inspect <pokemon_name>` — Inspect a caught Pokémon by name
- `pokedex` — List all caught Pokémon

## Testing

Run all tests using:

```sh
npm test
```

## Project Structure

- `src/` — Source code
- `src/commands.ts` — Command registration
- `src/state.ts` — Application state management
- `src/pokeapi.ts` — PokeAPI integration
- `src/pokecache.ts` — Caching layer
- `src/repl.ts` — REPL loop
