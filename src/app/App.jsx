import React from 'react'
import { Route, Routes } from 'react-router'
import Login from './pages/auth/login/Login'
import Layout from './pages/protected/Layout/Layout'
import About from './pages/protected/About/About'
import Home from './pages/protected/Home/Home'
import Orders from './pages/protected/Orders/Orders'
import Products from './pages/protected/Products/Products'
import AddProducts from './pages/protected/AddProducts/AddProducts'
import EditProducts from './pages/protected/EditProducts/EditProducts'
import Brands from './pages/protected/Brands/Brands'
import SubCategory from './pages/protected/SubCategory/SubCategory'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Login />} />
          <Route path="home" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="orders" element={<Orders />} />
          <Route path="products" element={<Products />} />
          <Route path="AddProducts" element={<AddProducts />} />
          <Route path="/Products/EditProducts/:id" element={<EditProducts />} />
          <Route path="brands" element={<Brands />} />
          <Route path="SubCategory" element={<SubCategory />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App