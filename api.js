import express, { response } from "express";

const app = express();
const PORT = 3000;
const arrayResponse = [{name: 'Diego', company: 'Hashtag Programação'}, {name: 'Alon', company: 'Hashtag Treinamentos'}];

app.get('/', (request, response) =>{
    response.json(arrayResponse);
});

app.listen(PORT, () => {
    console.log(`O servidor está rodando na porta ${PORT}`);
});
