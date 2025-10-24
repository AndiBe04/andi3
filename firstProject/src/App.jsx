import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Navbar from './components/Navbar.jsx'
import { BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import Product from './components/Product.jsx'

function App() {

  return (
    <>
      <Router>
          <Navbar />
          <Routes>
              <Route exact path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/product" element={<Product />} />
          </Routes>
      </Router>
    </>
  )
}

export default App
