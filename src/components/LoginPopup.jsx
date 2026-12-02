import './LoginPopup.css';
import { GoogleLogin } from '@react-oauth/google';
import {jwtDecode} from 'jwt-decode';
import {useNavigate} from 'react-router-dom';
import {useState} from 'react';
import logoImg from '../assets/login-logo.png';
import logoWhiteImg from '../assets/login-white-logo.png';

function LoginPopup({onClose, onLoginSuccess,darkMode}) {
  const navigate = useNavigate(); 
  const [step,setStep]=useState('main');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    const trimedEmail = email.trim();
    if (!trimedEmail || !password) {
      return;
    }
    const namePart = trimedEmail.split('@')[0];

    onLoginSuccess?.({email: trimedEmail,given_name: namePart, provider: 'email'});
    onClose();
    navigate('/');
  }

  const handleBackToMain = () => {
    setEmail('');
    setPassword('');
    setStep('main');
  }

  return (
    <div className="login-popup-card">
      <button className='close-btn' type="button" onClick={onClose}>
        &times;
      </button>
      
      {step === 'main' ? (
      <form className='form'>
        <GoogleLogin
        text="continue_with"
        width="300"
        margin-bottom="40"
          onSuccess={(credentialResponse) => {
            const decodedUser = jwtDecode(credentialResponse.credential);
            console.log('Logged in:', decodedUser);
            onLoginSuccess?.(decodedUser);
            onClose();
            navigate('/');
          }}
            onError={() => {
            console.log('Login Failed');
          }}
        auto_select={true}/>
        <button type="button" className='email-btn' onClick={() => setStep('email')}>
          Continue with Email
        </button>
        <div className='phn-num'>
          <span className='number'>+91</span>
          <input type="tel" placeholder="Enter your Phone Number"/>
        </div>
      </form>
      ):(
        <div>
          <button type="button" className='back-btn' onClick={handleBackToMain}>
            &#8592; Back
          </button>
          <form className='form' onSubmit={handleEmailSubmit}>
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <div>
              <a href="#" onClick={(e) => e.preventDefault()}>
                Forgot Password?
              </a>
            </div>
            <button type="submit">Login</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default LoginPopup; 