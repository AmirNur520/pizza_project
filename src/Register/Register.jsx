import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Register.css'

export default function Register() {
    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [name, setName] = useState('')
    const [error, setError] = useState('')

    const submit = (e) => {
        e.preventDefault()

        if (!name || !email || !password) {
            setError('Пожалуйста, заполните все поля!')
            return
        }

        if (password.length < 6) {
            setError('Пароль должен быть минимум 6 символов!')
            return
        }

        const user = { name, email, password }
        localStorage.setItem('user', JSON.stringify(user))

        navigate('/login')
    }

    return (
        <div className="auth__container">
            <form className='auth__form' onSubmit={submit}>
                <h1>Регистрация</h1>
                <input className='register__input' 
                type="text" 
                placeholder='Введите ваше имя'
                value={name}
                onChange={(e) => setName(e.target.value)}
                />
                <input className='register__input'
                type="email" 
                placeholder='Введите электронную почту'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />
                <input className='register__input'
                type="password" 
                placeholder='Введите пароль'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                />
                {error && <p className='error__text'>{error}</p>}
                <button className='btn-acc'>Создать аккаунт</button>
                <p className='switch__text'>Уже есть аккаунт? <Link to='/login'>Войти</Link></p>
            </form>
        </div>
    )
}