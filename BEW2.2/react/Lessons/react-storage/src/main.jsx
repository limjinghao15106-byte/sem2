import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import LocalStorageExample from './LocalStorage.jsx'

createRootimport LocalStorageExample from './LocalStorage.jsx'
(document.getElementById('root')).render(
  <StrictMode>
    <LocalStorageExample />
  </StrictMode>,
)
