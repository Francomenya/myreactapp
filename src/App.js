
import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Firstcomponent from './components/Firstcomponent';
import Secondcomponent from './components/Secondcomponent';
import AboutUs from './components/Aboutus';
import Services from './components/Services';
import Thirdcomponent from './components/Thirdcomponent';
import Products from './components/Products';
import Notfound from './components/Notfound';
import Contacts from './components/Contacts';


function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>welcome to react application</h1>
          <nav>
          <  Link to="/" className='mylinks'>Home</Link>
          <  Link to="/second" className='mylinks'>second</Link>
          <  Link to="/aboutus" className='mylinks'>aboutus</Link>
          <  Link to="/services" className='mylinks'>services</Link>
          <  Link to="/third" className='mylinks'>third</Link>
          <  Link to="/products" className='mylinks'>products</Link>
          <  Link to="/contacts" className='mylinks'>contacts</Link>


          </nav>

          <Routes>
            <Route path="/" element={<Firstcomponent/>} />
             <Route path="/second" element={<Secondcomponent/>} />
             <Route path="/aboutus" element={<AboutUs/>} />
             <Route path="/services" element={<Services/>} />
             <Route path="/third" element={<Thirdcomponent/>} />
             <Route path="/products" element={<Products/>} />
             <Route path="/contacts" element={<Contacts/>} />
            <Route path="*" element={<Notfound/>} />
          </Routes>




        </header>
      </div>
    </Router>
  );
}

export default App;
