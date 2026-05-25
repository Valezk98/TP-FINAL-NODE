
//Función para sanitizar array, fue pensada para el campo de borders
export const sanitizedArray = (value) => {
    //Si el valor del campo que llega es array
    if (Array.isArray(value)) {
        //Por cada elemento de dicho valor array se pregunta si es string, si lo es, quita espacios al comienzo y al final y sino lo deja asi, por ultimo pasan por un filtro para eliminar valores falsy
        return value.map((item) => typeof item === "string" ? item.trim() : item).filter(Boolean);
    }
    //Si el valor no es un string, devuelve array vacio
    if (typeof value !== "string") { 
        return [];
    }
    //Si el value llega como string (lo mas probable) se saltea el if Array.isArray y pasa por acá, donde ademas de los metodos del filtro de falsies y el trim, se separa cada elemento por las comas con split
    return value.split(',').map((string) => string.trim()).filter(Boolean);
};

