// import logo from './logo.svg';
import './App.css';
// import Login from './login';
// import Register from './Register';
import { BrowserRouter,Route,Switch,Redirect } from'react-router-dom';

import Register from "./Register";
import NavBar from './Navbar';
import NotFound from "./Notfound";
import Login from  './Login';
import Movies from  './Movies';
import ShowMovies from './ShowMovies';
import Favorites from './Favorites';
import { useState } from 'react';
import { Langcontext } from './context/langcontext';


 function App() {
 const [keyword, setKeyword] = useState("popular");
 const [context,setcontext]=useState("EN")



  return ( <>
    
 <BrowserRouter basename={process.env.PUBLIC_URL}>
       <Langcontext.Provider value={{context,setcontext}}>
             <NavBar search={setKeyword} />
            <Switch>
            
              <Route path="/" exact render={() => <Redirect to="/movie" />} />

              <Route component={Login}  path="/login" exact />
              <Route component={Register}  path="/register" exact />
              {/* <Route component={Movies}  path="/movie" exact /> */}

              <Route path="/movie" exact>
            <Movies keyword={keyword} />
           </Route>
               <Route component={ShowMovies} path="/show/:id"/>
               <Route component={Favorites} path="/fav"/>
              
              <Route component= {NotFound} path="*" />
            </Switch>
            </Langcontext.Provider>
        </BrowserRouter>


     

    


</>

  )
  
 }



export default App;
