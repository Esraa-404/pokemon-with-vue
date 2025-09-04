const { createApp } = Vue;

createApp({
data() {
    return {
        pokemonName: "",
        pokemon: null
    };
},
methods: {
async getPokemon() {
    if (!this.pokemonName) return;
    try {
        const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${this.pokemonName.toLowerCase()}`
        );
        if (!response.ok) throw new Error("Not found");
        this.pokemon = await response.json();
    } catch (err) {
        alert("Pokémon not found!");
        this.pokemon = null;
    }
}
}
}).mount("#app");
