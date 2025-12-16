async function listar20() {
    try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
        const data = await res.json();
        console.log("--- Primeros 20 Pokémon ---");
        data.results.forEach((poke, index) => {
            console.log(`${index + 1}: ${poke.name}`);
        });
    } catch (error) {
        console.error(error);
    }
}
listar20();