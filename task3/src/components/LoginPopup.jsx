import './LoginPopup.css';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import logoImg from '../assets/login-logo.png';
import logoWhiteImg from '../assets/login-white-logo.png';

function LoginPopup({ onClose, onLoginSuccess, darkMode, redirectTo = '/' }) {
  const navigate = useNavigate();
  const [step, setStep] = useState('main');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const completeLogin = (userPayload) => {
    onLoginSuccess?.(userPayload);
    onClose?.();
    if (redirectTo) {
      navigate(redirectTo);
    }
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedEmail || !emailPattern.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address (e.g., name@example.com).');
      return;
    }
    if (!password.trim()) {
      setErrorMsg('Please enter your password.');
      return;
    }

    setErrorMsg('');
    const namePart = trimmedEmail.split('@')[0];
    completeLogin({ email: trimmedEmail, given_name: namePart, provider: 'email' });
  };

  const handlePhoneChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPhone(digitsOnly);
  };

  const handleBackToMain = () => {
    setEmail('');
    setPassword('');
    setErrorMsg('');
    setStep('main');
  };

  return (
    <div className="login-backdrop" onClick={onClose}>
      <div
        className={`login-popup-card ${darkMode ? 'dark' : ''}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Sign in"
      >
        <button className="close-btn" type="button" onClick={onClose} aria-label="Close popup">
          &times;
        </button>

        <div className="login-header">
          <img
            src={darkMode ? logoWhiteImg : logoImg}
            alt="App logo"
            className="signin-logo"
          />
          <h2 className='welcome-text'>Welcome back</h2>
          <p className='msg-text'>Sign in to book tickets and manage your orders</p>
        </div>

        {step === 'main' ? (
          <div className="login-main-stack">
            <div className="google-btn-wrap">
              <GoogleLogin
                text="continue_with"
                width="320"
                onSuccess={(credentialResponse) => {
                  const decodedUser = jwtDecode(credentialResponse.credential);
                  completeLogin({ ...decodedUser, provider: 'google' });
                }}
                onError={() => {
                  setErrorMsg('Google sign-in failed. Please try again.');
                }}
                auto_select={false}
              />
            </div>

            <div className="divider">
              <span className='alt-text'>or</span>
            </div>

            <button
              type="button"
              className="email-btn"
              onClick={() => {
                setErrorMsg('');
                setStep('email');
              }}
            >
              Continue with Email
            </button>

            <div className="phn-num">
              <span className="number">+91</span>
              <input
                type="tel"
                inputMode="numeric"
                placeholder="10-digit phone number"
                value={phone}
                className='phn-field'
                onChange={handlePhoneChange}
              />
            </div>

            {errorMsg && <p className="login-error">{errorMsg}</p>}
          </div>
        ) : (
          <div>
            <button type="button" className="back-btn" onClick={handleBackToMain}>
              &#8592; Back to options
            </button>

            <form className="form" onSubmit={handleEmailSubmit} noValidate>
              <label htmlFor="login-email" className='email-label'>Email</label>
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                className='email-field'
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
              />

              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                className='password-field'
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
              />

              <div className="form-meta">
                <a className='forget-pass' href="#forgot" onClick={(e) => e.preventDefault()}>
                  Forgot Password?
                </a>
              </div>

              {errorMsg && <p className="login-error">{errorMsg}</p>}

              <button type="submit" className="submit-btn">
                Login
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default LoginPopup;