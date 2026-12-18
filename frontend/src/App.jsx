import React from 'react'
import Products from './components/Products'
import Data from './components/Data'
import {BrowserRouter as Router,Routes,Route} from "react-router-dom"
import PaymentSuccess from './components/PaymentSuccess'
const App = () => {
  return (
    
    <Router>
      <Routes>
        <Route path='/' element={<Products data={Data} />}/>
        <Route path='/paymentSuccess' element={<PaymentSuccess/>}/>
        
      </Routes>
    </Router>

     
    
   
    
  )
}

export default App