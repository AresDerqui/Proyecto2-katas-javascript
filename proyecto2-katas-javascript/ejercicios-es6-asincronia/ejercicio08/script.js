const select$$ = document.querySelector('#character-list');
const img$$ = document.querySelector('.character-image');

const getCharacters = async () => {
    try {
        const response = await fetch('https://thronesapi.com/api/v2/Characters');
        const characters = await response.json();
        
        characters.forEach(character => {
            const option$$ = document.createElement('option');
            option$$.value = character.imageUrl;
            option$$.textContent = character.fullName;
            select$$.appendChild(option$$);
        });
    } catch (error) {
        console.log("Error obteniendo personajes:", error);
    }
};

// Evento para cambiar la imagen cuando el usuario selecciona un nombre
select$$.addEventListener('change', (event) => {
    img$$.src = event.target.value;
});

getCharacters();