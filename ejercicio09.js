async function buscarPoke() {
    const id = document.getElementById("pokeInput").value;
    const container = document.getElementById("resultado9");
    
    if(!id) return alert("Ingresa un ID");

    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        if (!res.ok) throw new Error("No encontrado");
        const data = await res.json();

        const habilidades = data.abilities.map(a => a.ability.name).join(", ");

        container.innerHTML = `
            <h3>${data.name.toUpperCase()}</h3>
            <img src="${data.sprites.front_default}" alt="${data.name}" width="150">
            <p><strong>ID:</strong> ${data.id}</p>
            <p><strong>Peso:</strong> ${data.weight}</p>
            <p><strong>Altura:</strong> ${data.height}</p>
            <p><strong>Habilidades:</strong> ${habilidades}</p>
        `;
    } catch (error) {
        container.innerHTML = `<p style="color:red">Error: ${error.message}</p>`;
    }
}