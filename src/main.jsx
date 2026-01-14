import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.jsx'
import Store from './Store.jsx';
import { ThemeProvider } from './ThemeContext.jsx';

// Use Vite's BASE_URL so BrowserRouter works when app is served from a sub-path (e.g. /Portfolio/)
const basename = import.meta.env.BASE_URL || '/';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <BrowserRouter basename={basename}>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/store" element={ <Store  /> } />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
)
