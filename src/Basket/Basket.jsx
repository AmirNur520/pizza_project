import { useState } from 'react'
import './Basket.css'

export default function Basket(props) {
    const [mod_order, setModOrder] = useState(false)

    const incr = (id) => {
        props.setBasket((prev) =>
        prev.map((item) => item.id === id ? {...item, sum: item.sum + 1} : item))
    }

    const decr = (id) => {
        props.setBasket((prev) => 
        prev.map((item) => item.id === id && item.sum > 1 ? {...item, sum: item.sum - 1} : item))
    }

    const total_score = props.basket.reduce((sum, item) => sum + item.price * item.sum, 0)

    const order = () => {
        setModOrder(true)
        props.setBasket([])
        localStorage.removeItem('basket')
    }

    const close_order = () => {
        setModOrder(false)
        props.close()
    }

    return (
        <div className="basket__block" onClick={props.close}>
            <div className="basket__modal" onClick={(e) => e.stopPropagation()}>
                <button className='close' onClick={props.close}>x</button>
                <h1>Корзина</h1>
                {props.basket.length === 0 ? (
                    <h4>Корзина пуста</h4>
                ) : (
                    props.basket.map((item) => (
                        <div key={item.id} className="basket__item">
                            <img src={item.img} />
                            <div className="basket__info">
                                <h4>{item.name}</h4>
                                <p>{item.price.toLocaleString()} сум</p>
                                <div className="btns-sum">
                                    <button onClick={() => decr(item.id)}>-</button>
                                    <span>{item.sum}</span>
                                    <button onClick={() => incr(item.id)}>+</button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
                {props.basket.length > 0 && (
                    <div className="basket__footer">
                        <h3>Итого: {total_score.toLocaleString()} сум</h3>
                        <button className='btn-order' onClick={order}>Оформить заказ</button>
                        <button className='btn-close' onClick={props.close}>Отмена</button>
                    </div>
                )}
            </div>
            {mod_order && (
                <div className="order__block" onClick={close_order}>
                    <div className="order__content" onClick={(e) => e.stopPropagation()}>
                        <h2>Заказ успешно оформлен!</h2>
                        <p>Спасибо за ваш заказ! Наш оператор свяжется с вами в ближайшее время.</p>
                        <button className='btn-resp' onClick={close_order}>ОК</button>
                    </div>
                </div>
            )}
        </div>
    )
}