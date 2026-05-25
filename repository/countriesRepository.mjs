import iRepository from "./iRepository.mjs";
import country from "../model/model.mjs";

class countriesRepository extends iRepository {

    async getCountryID(id){
        return await country.findById(id)
    }

    async addCountry(countryData){
        return await country.create(countryData);
    }

    async deleteCountryById(id){
        return await country.findByIdAndDelete(id);
    }

    async editCountryById(id, countryData){
        return await country.findByIdAndUpdate(id, countryData, { new: true })
    }

    async getAllCountries(){
        return await country.find();
    }

    async saveCountries(countries){
        if (!Array.isArray(countries) || countries.length === 0) {
            return [];
        }

        const operations = countries.map((countryData) => ({
            updateOne: {
                filter: { name: countryData.name },
                update: { $setOnInsert: countryData },
                upsert: true
            }
        }));

        return await country.bulkWrite(operations);
    }
}

export default new countriesRepository();

//El repositorio que hereda a la interfaz para usar los metodos que esta estableció mas algunos extras, para obtener todos los paises y el de guardar en la base los que llegaron desde la API

//se exporta a servicios
