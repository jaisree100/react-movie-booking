import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import { googleLogout } from '@react-oauth/google';
import Navbar from './components/Navbar.jsx';
import Footer from './components/footer.jsx';
import HomePage from './pages/HomePage.jsx';
import DetailsPage from './pages/DetailsPage.jsx';
import MovieDetailPage from './pages/MovieDetailPage.jsx';
import CartPage from './pages/CartPage.jsx';
import './App.css';

function App() {
  const[darkMode,setDarkMode]=useState(false);
  const [user, setUser] = useState(null);
  const toggleTheme=()=>{setDarkMode(prev=>!prev)};
  const handleLogout = () => {
    googleLogout();
    setUser(null);
  };
  return (
    <div className={`appwrapper ${darkMode ? 'dark-theme' : ''}`}>
      <Router>
        <div className='app-nav'>
          <Navbar 
          darkMode={darkMode}
          toggleTheme={toggleTheme}
          user={user}
          onLoginSuccess={setUser}
          onLogout={handleLogout}
          />
          <div className='app-content'>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path='/details' element={<DetailsPage/>}/>
              <Route path='/moviedetail/:id' element={<MovieDetailPage/>}/>
              <Route path='/cartdetail' element={<CartPage/>}/>
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </div>
  );
}

export default App;
import './App.css';
import Products from './data/products.json';
import ProductCard from './components/component.jsx';
import Navbar from './components/navbar.jsx';
import Footer from './components/footer.jsx';
import { useState } from 'react';
function App(){
  const[selectedCategory,onselectedCategory]=useState("All");
  const[searchQuery,setSearchQuery]=useState("");
  const[darkMode,setDarkMode]=useState(false);
  const toggleTheme=()=>{setDarkMode(prev=>!prev)}
  const filteredProducts = Products.filter(product =>{
    const matchCategory= selectedCategory==="All"|| product.category === selectedCategory;
    const matchSearch= product.name.toLowerCase().includes(searchQuery.toLowerCase())||
                       product.category.toLowerCase().includes(searchQuery.toLowerCase())||
                       product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });
  return(
    <div className={`appwrapper ${darkMode ? 'dark-theme' : ''}`}>
    <div>
      <Navbar 
      selectedCategory={selectedCategory}
      onselectedCategory={onselectedCategory}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      darkMode={darkMode}
      toggleTheme={toggleTheme}
      />
    </div>
    <div className="App-container">
      {filteredProducts.map(product => <ProductCard key={product._id} product={product} />)}
    </div>
    <div>
      <Footer/>
    </div>
    </div>
  )
}
export default App