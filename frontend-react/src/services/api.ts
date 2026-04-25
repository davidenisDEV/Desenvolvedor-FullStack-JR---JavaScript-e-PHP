import axios from 'axios';


export const apiPhp = axios.create({
  baseURL: 'http://localhost:8000/api/v1',
});

export const apiNode = axios.create({
  baseURL: 'http://localhost:3000/api/v1',
});