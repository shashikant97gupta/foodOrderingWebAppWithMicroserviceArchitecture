import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { AppProvider } from './context/AppContext.tsx';

export const authServiceUrl = `http://localhost:5000`;
export const restaurantServiceUrl = `http://localhost:5001`;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GoogleOAuthProvider clientId="774586094645-fn6gchien7fl4dlus85vp7ok92nbjceg.apps.googleusercontent.com">
      <AppProvider>
        <App />
      </AppProvider>
    </GoogleOAuthProvider>    
  </StrictMode>,
)
