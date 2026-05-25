import express from 'express';
import expressEjsLayouts from 'express-ejs-layouts';
import dotenv from 'dotenv';
import connectDB from './DB/DBconfig.mjs';
import router from './routes/routes.mjs';
import path from 'path';
import { fileURLToPath } from 'url';
// import morgan from 'morgan';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 4000;
const HOST = process.env.HOST || 'localhost'

const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(expressEjsLayouts);
app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.set('view engine', 'ejs');
app.set('layout', 'layout');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// inicio
app.use('/', router)
// error 404
app.use((req, res)=>{
    res.status(404).render('404', {title: "Pagina no encontrada"})
});


connectDB();


app.listen(PORT, ()=>{
    console.log(`Servidor corriendo en http://${HOST}:${PORT}`)
}) 







