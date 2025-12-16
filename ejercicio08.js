async function pokemonAleatorio() {
    const randomId = Math.floor(Math.random() * 898) + 1;
    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
        const data = await res.json();
        console.log(`Pokémon Aleatorio (ID: ${randomId}): ${data.name}`);
    } catch (error) {
        console.error(error);
    }
}
pokemonAleatorio();