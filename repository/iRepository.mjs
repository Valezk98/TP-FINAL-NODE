export default class iRepository {

    getCountryID(id){
        throw new Error('getCountryID() not implemented')
    }

    addCountry(country){
        throw new Error("addCountry() not implemented");
    }

    deleteCountryById(id){
        throw new Error("deleteCountrybyId() not implemented")
    }

    editCountryById(id, country){
        throw new Error("editCountryById() not implemented")
    }

    getAllCountries(){
        throw new Error("getAllCountries() not implemented")
    }

    saveCountries(countries){
        throw new Error("saveCountries() not implemented")
    }
}

//Esta es la interfaz del repositorio, la que establece los metodos CRUD que deben usarse en la aplicación