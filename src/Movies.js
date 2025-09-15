import { useEffect, useState } from "react";
import axios from "axios";
import Mycard from "./Mycard";
import NavBar from "./Navbar";
import { axiosIntanc } from "./Network/axiosinstance";


function Movies({keyword}) {
  const [list, setList] = useState([]);
  const [page, setPage] = useState(1);


  const totalPages = 5;



  useEffect(() => {

     const url=
     keyword && keyword !== "popular"
        ? `https://api.themoviedb.org/3/search/movie?api_key=29cf44b93ca83bf48d9356395476f7ad&query=${keyword}&page=${page}`
        : `popular?api_key=29cf44b93ca83bf48d9356395476f7ad&page=${page}`;


    
    axiosIntanc
      .get(url)
      .then((res) => setList(res.data.results))
      .catch((err) => console.log(err));
  }, [page,keyword]);



  return (
    <div className="bg-dark text-white min-vh-100">
       


      <div className="container py-5">
        <h2 className="text-center mb-5 fw-bold" style={{ color: "tomato" }}>
          Movies List
        </h2>

        <div className="row g-4">
          {list.map((movie) => (
            <div key={movie.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <Mycard
                title={movie.title}
                image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                path={`/show/${movie.id}`}
                vote={movie.vote_average}
                fav={true}
              />
            </div>
          ))}
        </div>

        {/* Pagination */}

        <nav className="d-flex justify-content-center mt-5">
        <ul className="pagination">
  <li className="page-item">
    <button
      className="page-link"
      style={{ backgroundColor: "tomato", color: "#fff", borderColor: "tomato" }}
      onClick={() => setPage(page - 1)}
    >
      Previous
    </button>
  </li>
  {[...Array(totalPages)].map((_, i) => (
    <li key={i} className={`page-item ${page === i + 1 ? "active" : ""}`}>
      <button
        className="page-link"
        style={{
          backgroundColor: page === i + 1 ? "tomato" : "#343a40",
          color: "#fff",
          borderColor: page === i + 1 ? "tomato" : "#6c757d",
        }}
        onClick={() => setPage(i + 1)}
      >
        {i + 1}
      </button>
    </li>
  ))}
  <li className="page-item">
    <button
      className="page-link"
      style={{ backgroundColor: "tomato", color: "#fff", borderColor: "tomato" }}
      onClick={() => setPage(page + 1)}
    >
      Next
    </button>
  </li>
</ul>

        </nav>
      </div>
    </div>
  );
}

export default Movies;
