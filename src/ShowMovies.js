import { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom/cjs/react-router-dom.min";
import Mycard from "./Mycard";
import { axiosIntanc } from "./Network/axiosinstance";

function ShowMovies() {
  const { id } = useParams();
  const [movie, setMovie] = useState({});

  useEffect(() => {
    axiosIntanc
      .get(
        `${id}?api_key=29cf44b93ca83bf48d9356395476f7ad`
      )
      .then((res) => setMovie(res.data))
      .catch((err) => console.log(err));
  }, [id]);



  
  return (
    <div className="bg-dark text-white min-vh-100">
      

      <div className="container py-5">
         <h2 className="text-center mb-5 fw-bold" style={{ color: "tomato" }}>
           Details
        </h2>
        <div className="row align-items-center g-4">
          
         
          <div className="col-md-4">
            {movie.poster_path && (
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                className="img-fluid rounded shadow-lg"
                alt={movie.title}
              />
            )}
          </div>

          
          <div className="col-md-8">
            <Mycard
              title={movie.title}
              overview={movie.overview}
              date={movie.release_date}
              // vote={movie.vote_average}
              runtime={movie.runtime}
              voteCount={movie.vote_count}
              popularity={movie.popularity}
         
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShowMovies;
