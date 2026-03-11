import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Quadrado from './quadrado.jsx'
import Paginacao from './paginacao.jsx'
import ColorPicker from './ColorPicker.jsx'
import Contador from './Contador.jsx'
import Detalhes from './detalhes.jsx'
import Tarefas from './Tarefas.jsx'
import Relogio from './Relogio.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Quadrado />
    <Paginacao />
    <ColorPicker />
    <Contador />
    <Detalhes />
    <Tarefas />
    <Relogio />
  </StrictMode>,
)
