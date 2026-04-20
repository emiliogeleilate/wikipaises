import axios from 'axios';

const api = axios.create({
  // Tente remover a baseURL temporariamente se o erro persistir
  // ou garanta que ela está exatamente assim:
  baseURL: 'https://restcountries.com/v3.1'
});

export default api;