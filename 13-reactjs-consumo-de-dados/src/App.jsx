import { BrowserRouter, Route,Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import CadastrarPage from './pages/CadastrarPAge'
import UsuariosPage from './pages/UsuariosPage'

function App() {

  return (
    <>
      <BrowserRouter>
      <Header/>
      <main>
        <Routes>
          <Route path='/'  element={<HomePage />}/>
          <Route path='/cadastrar' element={<CadastrarPage />} />
          <Route path='/clientes' element={<UsuariosPage />} />

        </Routes>

      </main>
      <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App
