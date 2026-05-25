import countriesRepository from "../repository/countriesRepository.mjs";

export async function getCountryIDSRVC(id){
    return await countriesRepository.getCountryID(id)
}

export async function addCountrySRVC(country){
    return await countriesRepository.addCountry(country);
}

export async function saveCountriesSRVC(countries){
    return await countriesRepository.saveCountries(countries);
}

export async function deleteCountryByIdSRVC(id){
    return await countriesRepository.deleteCountryById(id);
}

export async function editCountryByIdSRVC(id, country){
    return await countriesRepository.editCountryById(id, country);
}

export async function getAllCountriesSRVC(){
    return await countriesRepository.getAllCountries();
}

