import { useState, useEffect } from 'react'
import Products from './Products/Products.jsx'
import Login from './Login/Login.jsx'
import Basket from './Basket/Basket.jsx'
import Register from './Register/Register.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'

import logo from './assets/logo.png'
import footer__logo from './assets/footer_logo.jpg'

export default function App() {
  const [user, setUser] = useState(() => {
   const saved = localStorage.getItem('user')
   return saved ? JSON.parse(saved) : false
  })
  const [search, setSearch] = useState('')
  const [basket, setBasket] = useState(JSON.parse(localStorage.getItem('basket')) || [])
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    localStorage.setItem('basket', JSON.stringify(basket))
  }, [basket])

  const add_basket = (pizza) => {
    setBasket((prev) => {
      const ex = prev.find((item) => item.id === pizza.id)
      if (ex) {
        return prev.map((i) => i.id === pizza.id ? {...i, sum: i.sum + 1} : i)
      }
      return [...prev, {...pizza, sum: 1}]
    })
  }

  const logout = () => {
    localStorage.removeItem('user')
    setUser(false)
  }

  const load = () => {
    setLoading(true)
    setTimeout(() => {
      setUser(true)
      setLoading(false)
    }, 3000)
  }

  return (
    <BrowserRouter basename='/pizza_project'>
    <div className='app'>
      {loading ? (
        <div className="preloader">
          <div className="spinner__block">🍕</div>
          <h1>Загрузка меню...</h1>
        </div>
      ) :!user ? (
        <Routes>
          <Route path='/' element={<Register />} />
          <Route path='/login' element={<Login setUser={load} />} />
        </Routes>
       ) : (
        <>
      <div className="header__block">
        <div className="logo__block">
        <img className='logo__img' src={logo} />
        <h1>PIZZA SHOP</h1>
        </div>  
          <input type="text" 
          className='input__block' 
          placeholder='Поиск товаров'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          />
          <button className='btn-show' onClick={() => setShow(true)}>🛒 Корзина ({basket.length})</button>
          <button className='btn-logout' onClick={logout}>Выйти</button>
      </div>
      <Routes>
        <Route path='/' element={<Products search={search} add_basket={add_basket} />}
        />
        <Route path='/basket' element={<Basket basket={basket} setBasket={setBasket} close={() => setShow(false)} />} />
      </Routes>
      {show && (
        <Basket basket={basket} setBasket={setBasket} close={() => setShow(false)} />
      )}
    <div className="footer__block">
      <div className="footer__logo">
        <img className='footer__img' src={footer__logo} />
        <h1>PIZZA SHOP</h1>
        <p>Самая вкусная пицца с доставкой по городу!</p>
      </div>
      <div className="footer__copy">
        <p>&copy; 2025 PIZZA - Все права защищены</p>
      </div>
    </div>
        </>
      )}
    </div>
    </BrowserRouter>
  )
}
