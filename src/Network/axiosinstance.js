import axios from "axios";

   
   
   
   export const axiosIntanc=axios.create({

      baseURL:"https://api.themoviedb.org/3/movie/"

   })