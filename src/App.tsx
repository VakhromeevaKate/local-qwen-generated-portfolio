import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './components/Home'
import Portfolio from './components/Portfolio'
import Footer from './components/Footer'

const App: React.FC = () => {
  return (
    <Router>
      <div className="App">
        <Header currentPage=''/>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App