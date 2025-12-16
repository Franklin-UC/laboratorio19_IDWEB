async function obtenerDatosPikachu() {
    try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu");
        const data = await res.json();
        console.log("--- Ejercicio 5 (Async/Await) ---");
        console.log(`Pikachu - Altura: ${data.height}, Peso: ${data.weight}`);
    } catch (error) {
        console.error("Error:", error);
    }
}
obtenerDatosPikachu();