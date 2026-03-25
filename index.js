const express = require("express");
const app = express;
app.use = (express.json());

const datos = require("./pokemon.json");
const combates = [];

app.get("/pokemon/lista",(req,res)=>{
    res.json(datos);
});

app.post("/pokemon/nuevo",(req,res)=>{
    const {nombre,tipo,vida,defensa,ataques} = req.body
    if(!nombre || !tipo || !vida || !defensa || !ataques){
        return res.status(400).send("faltan datos necesarios");
    }

    const nuevoPokemon = {nombre,tipo,vida,defensa,ataques};
    datos.push(nuevoPokemon);
    res.json({status: "OK"})
});

app.get("/combate/lista",(req,res)=>{
    res.json({ combates: combates });
});

app.get("/combate/estado/id",(req,res)=>{
    const id = parseInt(req.params.id);

    const combate = combates.find(p => p.id === id);

    if (!combate) {
        return res.status(404).json({ combate: "Combate no encontrado" });
    }

    res.json(datos);
});

app.post("combate/nuevo",(req,res)=>{
    const {pokemon1,pokemon2} = req.body;
    const poke1 =  pokemon1 = datos.find(pokemon => pokemon.nombre === pokemon1);
    const poke2 =  pokemon2 = datos.find(pokemon => pokemon.nombre === pokemon2);

    if(!poke1|| !poke2){
        return res.status(400).send("Uno de los dos pokemon no existe");
    }

    const nuevoCombate = {
        id: combates.length +1,
        pokemon1: {nombre: poke1.nombre,vida,poke1.vida},
        pokemon2: {nombre: poke2.nombre,vida,poke2.vida},
        turno:1,
        ganador: null
    };

    combates.push(nuevoCombate);
    res.json({combate: nuevoCombate.id});
});

app.post('/combate/ataque', (req, res) => {
    const { id, ataqueNombre } = req.body;
    const combate = combates.find(c => c.id === id);

    if (!combate) return res.status(400).send("El combate no existe");

    // Identificar quién ataca según el turno
    const atacanteNombre = combate.turno === 1 ? combate.pokemon1.nombre : combate.pokemon2.nombre;
    const defensor = combate.turno === 1 ? combate.pokemon2 : combate.pokemon1;

    // Buscar los datos del atacante en el JSON para ver sus ataques
    const pokemonAtacante = datos.find(p => p.nombre === atacanteNombre);
    const ataque = pokemonAtacante.ataques.find(a => a.nombre === ataqueNombre);

    if (!ataque) return res.status(400).send("El ataque no existe");

    // Calcular daño (puedes simplificarlo, ej: daño = potencia / 2)
    const daño = ataque.potencia / 2;
    defensor.vida -= daño;

    // Cambiar turno y ver si hay ganador
    if (defensor.vida <= 0) {
        defensor.vida = 0;
        combate.ganador = atacanteNombre;
    } else {
        combate.turno = combate.turno === 1 ? 2 : 1;
    }

    res.json({ "golpe": daño });
});

app.post('/combate/borrar', (req, res) => {
    const id = parseInt(req.body.id);
    const index = combates.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(400).send("El combate no existe");
    }

    combates.splice(index, 1);
    res.json({ "status": "ok" });
});


app.listen(3000 ,() =>{
    console.log("Esta escuchando en el puerto 3000")
})