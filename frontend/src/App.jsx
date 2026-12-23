
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import CarSaleProject from './pages/CarSaleProject'
import HeartRateProject from './pages/HeartRateProject'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/projects/car-sale-management"
          element={<CarSaleProject />}
        />

        <Route
          path="/projects/heart-rate-estimation"
          element={<HeartRateProject />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
