import mongoose from 'mongoose';

const countriesSchema = new mongoose.Schema({
    name: { type : String, required: true, unique: true },
    capital: { type : String, required: true },
    population: { type : Number, required: true },
    borders: { type: [String], required: true },
    area: { type : Number, required: true },
    timezones: { type: [String], required: true },
    creator: { type: String, required: true}
})

const country = mongoose.model('countries', countriesSchema, 'Grupo-29')

export default country;

//con mongoose.Schema se creo los campos obligatorios que tienen que tener los paises nuevps, y definiendo que tipo de dato se espera en cada uno
//y con mongoose.model creo un modelo, al que le pongo nombre, usa los campos del esquema creado y se le coloca el nombre de la colección de mongo a donde se van a almacenar, todo esto asignado a una constante, esta se exporta al repositorio de paises 