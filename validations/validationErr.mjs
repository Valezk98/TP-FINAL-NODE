import { validationResult } from "express-validator";

export default function validationErr(req, res, next){

    const result = validationResult(req);
    
    console.log('result de validationErr:', result.array())

    //si la lista de errores no está vacia
    if(!result.isEmpty()){
        //creo una constante que va a contener un objeto vacio(para llenar despues)
        const errors = {};
        /* 
            Y por cada elemento del array de errores que devuelve validator se crea la constante field
            que limpia el indice al final del campo
        */
        result.array().forEach(error => {

            const field = error.path.replace(/\[\d+\]$/, '');
            //si errors está vacio, le asigna el mensaje del error en el campo
            if (!errors[field]) {
                errors[field] = error.msg;
            }

        });

        //Para persistir lo que se colocó en cada campo
        const country = { ...req.body };
        
        //Toma el id de req.params si en la url se encuentra /updatecountry
        if (req.originalUrl.includes('/updateCountry/')) {
            country._id = req.params.id;
        }

        //Si en la url está /updateCountry, renderiza el formulario para actualizar, sino el de agregar
        return res.status(400).render(
            req.originalUrl.includes('/updateCountry/') ? 'updateForm' : 'addForm',
            { title: 'Agrega un país', country, errors }
        );
    }

    next()
}
