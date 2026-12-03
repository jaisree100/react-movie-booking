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