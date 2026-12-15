import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Navbar.css'; 
import logoImg from '../assets/login-logo.png';
import logoWhiteImg from '../assets/login-white-logo.png';
import { useCart } from '../CartContext';
import LoginPopup from './LoginPopup';
import appLogo from '../assets/APP-LOGO.png'

function Navbar({toggleTheme,darkMode,user, onLogout,onLoginSuccess }) {
  const [locationName, setLocationName] = useState('Loading...');
  const [showLogin, setshowLogin]=useState(false);
  const { totalCount } = useCart();

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const response = await axios.get('https://ipapi.co/json/');
        const city = response.data.city;
        const country = response.data.country_name;
        setLocationName(city ? `${city}, ${country}` : 'Location Unavailable');
      } 
      catch (error) {
        console.error("Error fetching location:", error);
        setLocationName('India');
      }
    };

    fetchLocation();
  }, []);

  return (
    <>
    <nav className="navbar">
      <img src={appLogo} alt='LOGO' className='app-logo' title='CINESPOT'/>
      <h3 title='Location'>📍{locationName}</h3>
      <Link to="/" className="nav-link" title='Home'><h3>Home</h3></Link>
      <Link to="/details" className="nav-link" title='Movies'><h3>Movies</h3></Link>
      <Link to='/cartdetail' className='cart' title='Cart'><h2>🛒{totalCount > 0 && <span className="cart-count">{totalCount}</span>}</h2></Link>
      <div className='dropdown'>
        <img 
            className='drop-icon' 
            src={user?.picture || (darkMode ? logoWhiteImg : logoImg)} 
            alt='Login-Logo'
            referrerPolicy="no-referrer"
            style={user?.picture ? { borderRadius: '50%',objectFit: 'cover' } : {}}
          />
      <div className='dropdown-content'>
            {user ? (
              <>
                <div style={{ fontWeight: 'bold', cursor: 'default' }}>
                  Hi, {user.given_name}
                </div>
                <div onClick={onLogout}>Log out</div>
              </>
            ) : (
              <div onClick={() => setshowLogin(true)}>Log in</div>
            )}
            <div onClick={toggleTheme}>{darkMode ? 'Theme:Light' : 'Theme:Dark'}</div>
          </div>
          </div>
    </nav>
    {showLogin && (
        <div className="modal-backdrop" onClick={() => setshowLogin(false)}>
          <div onClick={(e) => e.stopPropagation()}>
            <LoginPopup onClose={() => setshowLogin(false)} 
              onLoginSuccess={onLoginSuccess}
              />
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;