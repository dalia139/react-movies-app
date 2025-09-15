import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToFav, removeFromFav } from "./redux/Action/FavAction";
import { FaHeart } from "react-icons/fa";
import { useState } from "react";

function Mycard(props) {
  const dispatch = useDispatch();
  const favorites = useSelector(state => state.combineFavorites.movies);

  const isFav = favorites.find(f => f.title === props.title);

  const defaultimage="https://cdn.pixabay.com/photo/2015/04/23/22/00/tree-736885_1280.jpg";
  const [errors,seterrors]=useState(false)


  const toggleFav = () => {
    if (isFav) {
      dispatch(removeFromFav(props.title));
    } else {
      dispatch(addToFav({
        title: props.title,
        image: props.image,
        path: props.path,
        vote: props.vote
      }));
    }
  };

  return (
    <div className="card h-100 bg-secondary text-white shadow border-0 position-relative">

  
      {props.fav && 
        <FaHeart
          size={25}
          className="position-absolute"
          style={{
            bottom: "25px",
            right: "60px",
            cursor: "pointer",
            color: isFav ? "tomato" : "white",
          }}
          onClick={toggleFav}
        />
      }

     
      {props.vote && (
        <span
          className="badge position-absolute top-0 end-0 m-2 p-2 rounded"
          style={{ backgroundColor: "tomato", color: "#fff" }}
        >
           {props.vote}
        </span>
      )}

    {/* {props.image} && props.path &&*/}

      {props.image && props.path && (
        <img
          src={errors||!props.image||props.image===null?defaultimage:props.image}
          onError={()=>seterrors(true)}
          className="card-img-top"
          alt={props.title}
          style={{ height: "350px", objectFit: "cover" }}
        />
      )}

      <div className="card-body d-flex flex-column">
        {props.title && <h4 className="card-title">{props.title}</h4>}
        {props.overview && <p className="card-text">{props.overview}</p>}
        {props.date && <p className="text-muted small">Release Date: {props.date}</p>}
        {props.vote && <p className="text-white small">Rating: {props.vote}/10</p>}
        {props.runtime && <p className="small">Runtime: {props.runtime} min</p>}
        {props.voteCount && <p className="small">Votes: {props.voteCount}</p>}
        {props.popularity && <p className="small">Popularity: {props.popularity}</p>}

        {props.path && (
          <div className="mt-auto text-center">
            <Link
              to={props.path}
              className="btn fw-bold"
              style={{ backgroundColor: "tomato", color: "#fff" }}
            >
              Show Details
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default Mycard;
