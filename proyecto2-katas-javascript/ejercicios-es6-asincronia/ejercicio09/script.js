const img$$ = document.querySelector('.random-image');

const getRandomPokemon = async () => {
    // Generar un número aleatorio entre 1 y 151
    const randomId = Math.floor(Math.random() * 151) + 1;
    
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
        const pokemon = await response.json();
        
        // Buscar la imagen oficial que es la de mejor calidad
        const imageUrl = pokemon.sprites.other['official-artwork'].front_default;
        
        img$$.src = imageUrl;
        img$$.alt = pokemon.name;
        
        console.log(`Has atrapado a: ${pokemon.name.toUpperCase()}`);
    } catch (error) {
        console.log("Error en la PokeAPI:", error);
    }
};

getRandomPokemon();