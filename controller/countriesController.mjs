import { addCountrySRVC, deleteCountryByIdSRVC, editCountryByIdSRVC, getCountryIDSRVC } from "../service/countriesService.mjs";

export async function getCountryIDCRTL(req, res){
   const { id } = req.params;

   const countryID = await getCountryIDSRVC(id);

   return countryID;
}

export async function addCountryCTRL(req, res){
    try {
        const addCountry = {
            name : req.body.name,
            capital : req.body.capital,
            population : req.body.population,
            borders : req.body.borders,
            area: req.body.area,
            timezones: req.body.timezones,
            creator: req.body.creator
        }

        await addCountrySRVC(addCountry);
        return res.redirect('/dashboard');

    } catch (error){
        res.status(400).render('400', { error: error.message, title: "Algo salió mal..."})
    }
}

export async function updateCountryByIdCTRL(req, res){
    try {
        const {id} = req.params;


        const updatedCountry = {
            name : req.body.name,
            capital : req.body.capital,
            population : req.body.population,
            borders : req.body.borders,
            area: req.body.area,
            timezones: req.body.timezones,
            creator: req.body.creator
        }

        await editCountryByIdSRVC(id, updatedCountry);

        return res.redirect('/dashboard?message=País+actualizado');

    } catch (error) {
        res.status(400).render('400', { error: error.message, title: "Algo salió mal..."})
    }
}


export async function deleteCountryByIdCTRL(req, res){
    try {
        const {id} = req.params;

        const result = await deleteCountryByIdSRVC(id);

        return res.status(200).render('deleted', { result, title: "Eliminado!", layout: false})

    } catch (error) {
        
        res.status(400).render('400', { error: error.message, title: "Algo salió mal..."})
    }
}