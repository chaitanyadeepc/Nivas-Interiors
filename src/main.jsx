import { createRoot } from 'react-dom/client'
import '@fontsource/gilda-display/latin-400.css'
import '@fontsource-variable/hanken-grotesk'
import './styles.css'
import { RouterProvider } from './router.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <RouterProvider>
    <App />
  </RouterProvider>,
)
