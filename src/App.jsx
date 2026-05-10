import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { Container } from 'react-bootstrap'
import Izbornik from './components/Izbornik'
import { Route, Routes } from 'react-router-dom'
import { RouteNames } from './constants'
import ProizvodiPregled from './pages/proizvodi/ProizvodiPregled'
import ProizvodiNovi from './pages/proizvodi/ProizvodiNovi'
import Home from './pages/Home'

function App() {

  return (
    <Container>
      <Izbornik />
      <Routes>
        <Route path={RouteNames.HOME} element={<Home />} />
        <Route path={RouteNames.PROIZVODI} element={<ProizvodiPregled />} />
        <Route path={RouteNames.PROIZVODI_NOVI} element={<ProizvodiNovi />} />
      </Routes>
      <hr />
      &copy; Petar Pan | Dorian Senaši
    </Container>
  )
}

export default App
