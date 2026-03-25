fs = require("fs");

function peleaPokemon(atacante, defensor) {
  let pokemonAtacante;
  let pokemonDefensor;
  let efectividad = 1;
  let dmg;

  // Leemos el archivo.json y guardamos sus datos.
  let dataA = fs.readFileSync(atacante, "UTF-8");
  // La variable recoge los datos del archivo y los guarda en formato JSON
  // JSON = Objeto ={}.
  pokemonAtacante = JSON.parse(dataA);

  let dataD = fs.readFileSync(defensor, "UTF-8");
  pokemonDefensor = JSON.parse(dataD);

  tabla_efectividad = {
    Fuego: {
      Planta: 2,
      Hielo: 2,
      Bicho: 2,
      Acero: 2,
      Agua: 0.5,
      Roca: 0.5,
      Dragon: 0.5,
      Electrico: 0.5,
    },
    Agua: {
      Fuego: 2,
      Tierra: 2,
      Roca: 2,
      Planta: 0.5,
      Electrico: 0.5,
      Dragon: 0.5,
    },
    Planta: {
      Agua: 2,
      Tierra: 2,
      Roca: 2,
      Fuego: 0.5,
      Hielo: 0.5,
      Veneno: 0.5,
      Volador: 0.5,
      Bicho: 0.5,
      Dragon: 0.5,
      Acero: 0.5,
    },
    Electrico: {
      Agua: 2,
      Volador: 2,
      Planta: 0.5,
      Electrico: 0.5,
      Dragon: 0.5,
      Tierra: 0,
      Fuego: 0.5,
    },
    Hielo: {
      Planta: 2,
      Volador: 2,
      Tierra: 2,
      Dragon: 2,
      Fuego: 0.5,
      Agua: 0.5,
      Hielo: 0.5,
      Acero: 0.5,
    },
  };

  for (let tipoAtacante in tabla_efectividad) {
    if (pokemonAtacante.tipo == tipoAtacante) {
      for (let tipoDefensor in tabla_efectividad[tipoAtacante]) {
        if (pokemonDefensor.tipo == tipoDefensor) {
          efectividad = tabla_efectividad[tipoAtacante][tipoDefensor];
        }
      }
    }
  }

  dmg = 50 * (pokemonAtacante.ataque / pokemonDefensor.defensa) * efectividad;

  pokemonDefensor.vida -= dmg;
     console.log(
    `${pokemonAtacante.nombre} hace ${dmg.toFixed(2)} de daño a ${pokemonDefensor.nombre}`
  );

  if(pokemonDefensor.vida <= 0){
    pokemonDefensor.vida = 0;
  }else{
    console.log(`le quedan ${pokemonDefensor.vida.toFixed(2)} puntos de vida`);
  }

  pokemonAtacante.peleas += 1;
  pokemonDefensor.peleas += 1;

  fs.writeFileSync(atacante, JSON.stringify(pokemonAtacante, null, 2));
  fs.writeFileSync(defensor, JSON.stringify(pokemonDefensor, null, 2));
}

peleaPokemon("charmander.json", "pikachu.json");
