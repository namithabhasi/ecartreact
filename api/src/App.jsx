
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Pnf from './PAGES/Pnf'
import Landingpage from './PAGES/Landingpage'
import Products from './PAGES/Products'
import Viewproduct from './PAGES/Viewproduct'
import Header from './COMPONENTS/Header'
import Footer from './COMPONENTS/Footer'
import Card from './COMPONENTS/Card'

function App() {


  return (
    <>
     
      <Header />
     
      <Routes>
       
        <Route path='landing' element={<Landingpage/>} />
        <Route path='products' element={<Products/>} />
        <Route path='viewproducts/:id' element={<Viewproduct/>} />
         <Route path='*' element={<Pnf/>} />
           <Route path='cards' element={<Card/>} />


      </Routes>
       <Footer />
    </>
  )
}

export default App
