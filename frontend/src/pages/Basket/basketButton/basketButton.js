import styless from './basketButton.module.css';
import React, { useState, useEffect } from "react";
import axios from "axios";

const BasketButton = ({ elem, basketItems = [], setBasketItems }) => {
    const token = localStorage.getItem("token");
    const currentItem = basketItems.find(item => item.id === elem.id);
    const currentCount = currentItem ? currentItem.count : 0;

    useEffect(() => {
        const updateCartOnServer = async () => {
            if (currentCount > 0) {
                try {
                    await axios.patch(
                        `https://tyteda.ru/api/goods/${elem.id}/shopping_cart/`,
                        { count: currentCount },
                        {
                            headers: {
                                authorization: `Token ${token}`,
                            },
                        }
                    );
                } catch (err) {
                    console.log(err);
                }
            }
        };



        updateCartOnServer();
    }, [currentCount, elem.id, token]);

    const decreaseItemCount = async () => {
        if (currentCount > 1) {
            // Уменьшаем количество товара в состоянии корзины
            setBasketItems(prev => prev.map(item =>
                item.id === elem.id ? { ...item, count: item.count - 1 } : item
            ));

            // Обновляем базу данных, чтобы отразить уменьшение
            try {
                await axios.patch(
                    `https://tyteda.ru/api/goods/${elem.id}/shopping_cart/`,
                    { count: -1 }, // Уменьшаем количество на 1
                    {
                        headers: {
                            authorization: `Token ${token}`,
                        },
                    }
                );
            } catch (err) {
                console.log(err);
            }
        } else {
            // Удаляем товар из состояния корзины и базы данных
            setBasketItems(prev => prev.filter(item => item.id !== elem.id));

            // Отправляем DELETE-запрос для удаления товара из базы данных
            try {
                await axios.delete(
                    `https://tyteda.ru/api/goods/${elem.id}/shopping_cart/`,
                    {
                        headers: {
                            authorization: `Token ${token}`,
                        },
                    }
                );
            } catch (err) {
                console.log(err);
            }
        }
    };

    const increaseItemCount = async () => {
        setBasketItems(prev => prev.map(item =>
            item.id === elem.id ? { ...item, count: item.count + 1 } : item
        ));

        try {
            await axios.patch(
                `https://tyteda.ru/api/goods/${elem.id}/shopping_cart/`,
                { count: +1 },
                {
                    headers: {
                        authorization: `Token ${token}`,
                    },
                }
            );
        } catch (err) {
            console.log(err);
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault(); // предотвращает обновление страницы
    };

    return (
        <form className={styless.formBtn} onSubmit={handleSubmit}>
            <div className={styless.countBtn} >
                <button type="button" className={styless.countDecrease} onClick={() => decreaseItemCount()}>-</button>
                <span className={styless.countBasket}>{currentCount}</span>
                <button type="button" className={styless.countIncrease} onClick={() => increaseItemCount()}>+</button>
            </div >
        </form>
    )
}

export default BasketButton;