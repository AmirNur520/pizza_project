import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Login.css'

export default function Login(props) {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    const submit = (e) => {
        e.preventDefault()
       const saved = JSON.parse(localStorage.getItem('user'))

       if (!saved) {
        setError('Аккаунт не найден!')
        return
       }

       if (saved.email !== email || saved.password !== password) {
        setError('Неверная почта или пароль')
       }

       props.setUser(true)
       navigate('/')
    }
    return (
        <div className="login__app">
        <div className="login__block">
            <h1>Вход</h1>
            <form onSubmit={submit}>
                <input className='login__input' 
                type="email"
                placeholder='Введите электронную почту' 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />
                <input className='login__input' 
                type="password"
                placeholder='Введите пароль'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                />
                {error && <p className='error__text'>{error}</p>}
                <button className='btn-enter' type='submit'>Войти</button>
                <p className='switch__text'>Нет аккаунта? <Link to='/'>Создать</Link></p>
            </form>
        </div>
        </div>
    )
}