let allPokemonData = []; 
let currentIndex = 0;    
const itemsPerPage = 3;  
async function initApp() {
    try {
        const promesas = [];
        for (let i = 1; i <= 12; i++) {
            promesas.push(fetch(`https://pokeapi.co/api/v2/pokemon/${i}`).then(r => r.json()));
        }
        
        allPokemonData = await Promise.all(promesas);
        
        renderCards();
    } catch (error) {
        console.error("Error cargando app:", error);
    }
}

function renderCards() {
    const container = document.getElementById("cards-container");
    container.innerHTML = "";

    const grupo = allPokemonData.slice(currentIndex, currentIndex + itemsPerPage);

    grupo.forEach(poke => {
        container.innerHTML += `
            <div class="card" style="border: 1px solid #333; padding: 15px; border-radius: 10px; width: 150px; text-align: center;">
                <img src="${poke.sprites.front_default}" alt="${poke.name}">
                <h3>${poke.name}</h3>
                <p>ID: ${poke.id}</p>
            </div>
        `;
    });

    document.getElementById("btn-prev").disabled = (currentIndex === 0);
    document.getElementById("btn-next").disabled = (currentIndex + itemsPerPage >= allPokemonData.length);
}

function nextGroup() {
    if (currentIndex + itemsPerPage < allPokemonData.length) {
        currentIndex += itemsPerPage;
        renderCards();
    }
}

function prevGroup() {
    if (currentIndex > 0) {
        currentIndex -= itemsPerPage;
        renderCards();
    }
}

initApp();