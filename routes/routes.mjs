import { Router } from 'express';
import getCountries from '../API/APIcon.mjs';
import { addCountryCTRL, updateCountryByIdCTRL, deleteCountryByIdCTRL, getCountryIDCRTL} from '../controller/countriesController.mjs';
import { saveCountriesSRVC, getAllCountriesSRVC, getCountryIDSRVC } from '../service/countriesService.mjs';
import { validateData } from '../validations/validations.mjs';
import validationErr from '../validations/validationErr.mjs';

const router = Router();

router.get('/', (req, res) => {
    try {

        res.status(200).render('home', { title: 'Bienvenido a LA Countries DB', layout: false });
        
    } catch (error) {
        res.status(500).render('ERR500', { error: error.message, title: 'Error interno' });
    }
})

router.get('/dashboard/', async (req, res) => {
    try {
        //Trae los paises
        const countries = await getAllCountriesSRVC();
        //Filtro por creador
        const filtered = countries.filter(country => country.creator?.trim().toLowerCase() === 'jorge');

        //paginacion
        //page toma ?page= de la url, si no existe toma 1
        const page = parseInt(req.query.page) || 1;
        //el limite de paises que se van a mostrar
        const limit = 10;
        //toma la lista de paises (los filtrados previamente) y los separa con slice
        const paginated = filtered.slice((page - 1) * limit, page * limit);

        res.status(200).render('dashboard', {title: 'Tabla de paises', countries: paginated, currentPage: page, totalPages: Math.ceil(filtered.length / limit) || 1
        });

    } catch (error) {
        res.status(500).render('ERR500', { error: error.message, title: 'Error interno' });
    }
});

router.post('/syncCountries', async (req, res) => {
    try {
        const countries = await getCountries();
        await saveCountriesSRVC(countries);
        res.redirect('/dashboard?message=Sincronización completada');
    } catch (error) {
        res.status(500).render('ER500', { error: error.message, title: 'Error' });
    }
});

router.get('/addCountry', (req, res)=>{
    res.render('addForm', { country: null , title : 'Agrega un país', errors: {} } )
})

router.post('/addedCountry', ...validateData(), validationErr, addCountryCTRL);

router.get('/updateCountry/:id', async (req, res)=>{
    try {
        const country = await getCountryIDCRTL(req, res);

        if (!country) {
            return res.status(404).render('404', { title: 'País no encontrado' });
        }

        res.render('updateForm', { country, title: "Editar país", errors: {} })

    } catch (error) {
        res.status(500).render('ERR500', {title: "Error interno"})
    };
})

router.post('/updateCountry/:id', ...validateData(), validationErr, updateCountryByIdCTRL);

router.get('/:id/deleted', deleteCountryByIdCTRL)

router.get('/info', (req,res)=>{
    res.render('info', { title: 'Sobre el proyecto'})
})

export default router;
