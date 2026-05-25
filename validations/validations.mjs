import { body } from "express-validator";
import { sanitizedArray } from "../controller/sanitizers.mjs";

export function validateData(){
    return [
        
        // el campo de nombre

        body('name').trim().escape().notEmpty().withMessage('El campo es obligatorio').isAlpha('es-ES', { ignore: ' ' }).withMessage('Este campo solo puede contener letras').isLength({ min : 3, max : 90}).withMessage('El nombre debe tener entre 3 y 90 caracteres'),

        // el campo de capital

        body('capital').trim().escape().notEmpty().withMessage('El campo no puede estar vacio').isAlpha('es-ES', { ignore: ' ' }).withMessage('El nombre de la capital solo puede contener letras').isLength({ min : 3, max : 90}).withMessage('El nombre de la capital debe tener entre 3 y 90 caracteres'),

        // el campo de borders


        body('borders')
            .customSanitizer(sanitizedArray)
            .isArray({ min : 1}).withMessage('El campo no puede estar vacio'),

        // Elementos del array de borders
        body('borders.*').trim().escape()
            .notEmpty().withMessage('El campo no puede estar vacio')
            .toUpperCase().isAlpha('es-ES', { ignore: " " }).withMessage('Los codigos de paises solo pueden estar conformados por letras').isLength({ min : 3, max : 3}).withMessage('Los codigos deben tener 3 caracteres'),

        //el campo de zonas horarias


        body('timezones')
            .customSanitizer(sanitizedArray)
            .isArray({min : 1}).withMessage('Debes ingresar al menos una zona horaria'),

        // Elementos del array de timezones
        body('timezones.*')
            .notEmpty().withMessage("El campo no puede estar vacio")
            .toUpperCase()
            .isLength({min : 3}).withMessage('Debe tener al menos 3 caracteres'),

        // el campo de población

        body('population').trim().escape().notEmpty().withMessage('El campo es obligatorio').isInt({ min : 10}).withMessage('El país debe tener al menos 10 habitantes').toInt(),

        // el campo de area

        body('area').trim().escape().notEmpty().withMessage('El campo es obligatorio').isInt({ min :0 }).withMessage('El valor del area debe ser un número').withMessage('El valor del area solo puede ser un número positivo').toInt()
    ]
}