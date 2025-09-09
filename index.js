// ChallengeClase4/index.js Creo a una Api con Express que traiga un chiste de chuck norris
// framework es Express  --- Ide Visual Studio Code

//importo las librerias
import express from 'express';
import cors from 'cors';

// creo la app
const app = express();
const port = 3000;

//agrego los middlewares
app.use(express.json());
app.use(express.urlencoded({ extends: true }));
app.use(cors());

//levanta el servidor
app.listen(port, () => {
    console.log('Este es mi servidor' + port);
})

//defino las rutas -> endpoint de Bienvenida
app.get('/', (req, res) =>{
    res.send('Este es el challenge de la clase 4');
});

//endpoint que trae un chiste de chuck norris
app.get('/chuckjokes', async(req,res)=>{
   const chisteApi = await fetch('https://api.chucknorris.io/jokes/random');
   const chisteJson = await chisteApi.json();
   const chiste = chisteJson.value;
   res.send(chiste);
   console.log('El chiste es: ' +chiste);

})