import axios from "axios";

const endpoint = "https://restcountries.com/v3.1/region/america";

export default async function getCountries() {
    try {
        const response = await axios.get(endpoint);

        return response.data
            .filter(country => country.languages && country.languages.spa)
            .map(country => ({
                name: country.name.common,
                capital: Array.isArray(country.capital) ? country.capital[0] : country.capital,
                population: country.population,
                area: country.area,
                borders: country.borders || [],
                timezones: country.timezones || [],
                creator: 'Jorge'
            }));
    } catch (error) {
        console.error(`Error getting data: ${error}`);
        return [];
    }
}

//La función mediante la que se hace un fetch a la API, esta función se usa en las rutas, para sincronizar con la API y traer solo los paises que cumplan con el filtro de idioma y ya mapeados para solo mostrar los datos especificados (ademas de que se les asigna un campo extra de creador con mi nombre por default)