
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Detaisofproduct from './component/Detaisofproduct';
import Homepage from './component/Home';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


function App() {

  return (
    <>
     <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/product-detail" element={<Detaisofproduct />} />

      </Routes>
    </Router>
      
    </>
  )
}

export default App
