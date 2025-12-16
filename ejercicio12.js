async function statsBase(nombre) {
    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
        const data = await res.json();
        
        console.log(`--- Stats de ${data.name} ---`);
        data.stats.forEach(s => {
            console.log(`${s.stat.name}: ${s.base_stat}`);
        });
    } catch (err) { console.error(err); }
}
