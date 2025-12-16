fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
    .then(res => res.json())
    .then(data => {
        console.log("--- Ejercicio 4 (.then) ---");
        console.log(`Pikachu - Altura: ${data.height}, Peso: ${data.weight}`);
    })
    .catch(err => console.error(err));