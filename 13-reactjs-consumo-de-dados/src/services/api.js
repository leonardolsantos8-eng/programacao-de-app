import axios from "axios";

const api = axios.create({
    baseURL: 'http://localhost:3000',

    //limite de 5 segundos para obter resposta da API.
    //caso n obtenha os dados, ira parar a solicitaçao.
    timeout: 5000
})

export default api


