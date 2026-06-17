fetch('https://pokeapi.co/api/v2/pokemon/ditto')
    .then(respuesta => respuesta.json())
    .then(pokemon => {
        console.log("Nombre del Pokémon: " + pokemon.name);
        console.log("Peso (weight): " + pokemon.weight);
    })