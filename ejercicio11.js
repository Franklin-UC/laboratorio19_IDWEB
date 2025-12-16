async function buscarTipo() {
    const termino = document.getElementById("inputTipo").value.toLowerCase();
    const div = document.getElementById("resTipo");

    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${termino}`);
        if (!res.ok) throw new Error("Pokémon no encontrado");
        const data = await res.json();

        const tipos = data.types.map(t => t.type.name).join(", ");

        div.innerHTML = `
            <h3>${data.name}</h3>
            <img src="${data.sprites.front_default}">
            <p><strong>Tipos:</strong> ${tipos}</p>
        `;
    } catch (error) {
        div.innerHTML = "No encontrado";
    }
}