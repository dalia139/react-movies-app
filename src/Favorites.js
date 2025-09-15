import { useSelector } from 'react-redux';
import Mycard from './Mycard';

function Favorites() {
  const favorites = useSelector(state => state.combineFavorites.movies);

  return (
    <div className='bg-dark vh-100'>
    <div className="container-fluid py-4 " >
      <h2 className="text-center   fw-bold " style={{color:"tomato"}}>My Favorites</h2>
      <div className="row">
        {favorites.length === 0 && <p className="text-center fw-bold">No favorites yet.</p>}
        {favorites.map(movie => (
          <div key={movie.title} className="col-md-3 mb-3">
            <Mycard
              title={movie.title}
              image={movie.image}
              path={movie.path}
              vote={movie.vote}
              fav={true}  
            />
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}

export default Favorites;
