const id = prompt("Ingrese el ID del Pokémon:");

if(id) {
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
        .then(res => {
            if (!res.ok) throw new Error("Pokémon no encontrado");
            return res.json();
        })
        .then(data => console.log(`El nombre del Pokémon es: ${data.name}`))
        .catch(err => console.error("Error:", err));
}