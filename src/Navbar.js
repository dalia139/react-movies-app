import { useContext, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Langcontext } from "./context/langcontext";

function NavBar({search}) {


  const favCount=useSelector(state=>state.combineFavorites.movies.length)
  const {context,setcontext}=useContext(Langcontext);


  const handleSearch=(e)=>{

   search(e.target.value );

  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-secondary shadow">
      <div className="container">
      
        <Link
          className="navbar-brand fw-bold"
          to="/"
          style={{ color: "tomato" }} 
        >
          Movies
        </Link>

     
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

   
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
     
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ">
            <li className="nav-item">
              <Link className="nav-link text-white fw-bold" to="/login">
                Login
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white fw-bold" to="/register">
                Register
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white fw-bold" to="/movie">
                Movies
              </Link>
            </li>



           {/*use context  */}
            {/* <li className="nav-item" m-5>
              <p>my contextLang:{context}</p>
              <button onClick={()=>setcontext(context ==="EN"?"AR":"EN")}>
            
               changLang

              </button>
            </li> */}
          </ul>

         {/* favorite */}

         <ul className="navbar-nav me-auto mb-2 mb-lg-0">
          <li className="nav-item">
            <Link className="nav-link text-white fw-bold" to="/fav">
               My Favorites <span className="badge bg-danger ">{favCount}</span>
            </Link>
          </li>
        </ul>






    
          <form className="d-flex" role="search">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search movies..."
              aria-label="Search"
              onChange={handleSearch}
            
            />
            <button
              className="btn"
              type="button"
              style={{ backgroundColor: "tomato", color: "#fff" }}
            >
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
