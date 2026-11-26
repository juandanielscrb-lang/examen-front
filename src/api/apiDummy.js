import axios from 'axios';

const apiDummy = axios.create({
  baseURL: 'https://dummyjson.com',
});

export default apiDummy;
