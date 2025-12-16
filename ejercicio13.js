async function verStats() {
    const nombre = document.getElementById("statInput").value.toLowerCase();
    const div = document.getElementById("tablaStats");

    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
        if(!res.ok) throw new Error("Error");
        const data = await res.json();

        let lista = `<h3>Stats de ${data.name}</h3><ul>`;
        data.stats.forEach(s => {
            lista += `<li><strong>${s.stat.name}:</strong> ${s.base_stat}</li>`;
        });
        lista += "</ul>";
        
        div.innerHTML = lista;
    } catch (err) {
        div.innerHTML = "Pokémon no encontrado";
    }
}