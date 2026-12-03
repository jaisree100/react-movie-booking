import { createRoot } from 'react-dom/client'
import { GoogleOAuthProvider } from '@react-oauth/google';
import { CartProvider } from './CartContext';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <GoogleOAuthProvider clientId="544979583345-dvcicgrkjitades61nfsu5t2g2agl91f.apps.googleusercontent.com">
    <CartProvider>
      <App />
    </CartProvider>
  </GoogleOAuthProvider>
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
