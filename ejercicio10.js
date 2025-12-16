async function mostrarDel1Al10() {
    const container = document.getElementById("lista-pokemon");
    let htmlContent = "";

    for (let i = 1; i <= 10; i++) {
        try {
            const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`);
            const data = await res.json();
            
            htmlContent += `
                <div style="border:1px solid #ccc; padding:10px; border-radius:8px; text-align:center; width: 120px;">
                    <img src="${data.sprites.front_default}" alt="${data.name}">
                    <p><strong>${data.name}</strong></p>
                    <small>ID: ${data.id}</small>
                </div>
            `;
        } catch (err) {
            console.error(err);
        }
    }
    container.innerHTML = htmlContent;
}

window.onload = mostrarDel1Al10;