import {useState} from 'react'
import {FaRupeeSign, FaCheckCircle} from 'react-icons/fa'
import {HiOutlineMinusSm} from 'react-icons/hi'
import {BsPlus} from 'react-icons/bs'

import Header from '../Header'
import Footer from '../Footer'

import './index.css'

const Cart = () => {
  const [cartList, setCartList] = useState(() => {
    const cartData =
      JSON.parse(localStorage.getItem('cartData')) || []

    return cartData
  })

  const [paymentSuccess, setPaymentSuccess] = useState(false)

  // UPDATE LOCAL STORAGE

  const updateLocalStorage = updatedCart => {
    localStorage.setItem(
      'cartData',
      JSON.stringify(updatedCart),
    )

    setCartList(updatedCart)
  }

  // INCREMENT

  const onIncreaseQuantity = id => {
    const updatedCart = cartList.map(eachItem => {
      if (eachItem.id === id) {
        return {
          ...eachItem,
          quantity: eachItem.quantity + 1,
        }
      }

      return eachItem
    })

    updateLocalStorage(updatedCart)
  }

  // DECREMENT

  const onDecreaseQuantity = id => {
    const updatedCart = cartList
      .map(eachItem => {
        if (eachItem.id === id) {
          return {
            ...eachItem,
            quantity: eachItem.quantity - 1,
          }
        }

        return eachItem
      })
      .filter(eachItem => eachItem.quantity > 0)

    updateLocalStorage(updatedCart)
  }

  // TOTAL PRICE

  const totalPrice = cartList.reduce(
    (total, eachItem) =>
      total + eachItem.cost * eachItem.quantity,
    0,
  )

  // PAYMENT

  const onClickPayment = () => {
    setPaymentSuccess(true)

    localStorage.removeItem('cartData')

    setCartList([])
  }

  // EMPTY CART

  if (cartList.length === 0 && !paymentSuccess) {
    return (
      <>
        <Header />

        <div className="empty-cart-container">

          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
            alt="empty cart"
            className="empty-cart-image"
          />

          <h1>Your Cart Is Empty</h1>

          <p>Add something from the menu</p>

        </div>

        <Footer />
      </>
    )
  }

  // PAYMENT SUCCESS

  if (paymentSuccess) {
    return (
      <>
        <Header />

        <div className="payment-success-container">

          <FaCheckCircle className="success-icon" />

          <h1>Payment Successful</h1>

          <p>Your order has been placed successfully</p>

        </div>

        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />

      <div className="cart-container">

        <h1 className="cart-title">
          My Cart
        </h1>

        <ul className="cart-list">

          {cartList.map(eachItem => (
            <li
              key={eachItem.id}
              testid="cartItem"
              className="cart-item"
            >

              <img
                src={eachItem.imageUrl}
                alt={eachItem.name}
                className="cart-image"
              />

              <div className="cart-details">

                <h1 className="cart-item-name">
                  {eachItem.name}
                </h1>

                <div className="quantity-container">

                  <button
                    type="button"
                    testid="decrement-quantity"
                    className="quantity-button"
                    onClick={() =>
                      onDecreaseQuantity(eachItem.id)
                    }
                  >

                    <HiOutlineMinusSm />

                  </button>

                  <p testid="item-quantity">
                    {eachItem.quantity}
                  </p>

                  <button
                    type="button"
                    testid="increment-quantity"
                    className="quantity-button"
                    onClick={() =>
                      onIncreaseQuantity(eachItem.id)
                    }
                  >

                    <BsPlus />

                  </button>

                </div>

              </div>

              <div className="price-container">

                <FaRupeeSign />

                <p>
                  {eachItem.cost * eachItem.quantity}
                </p>

              </div>

            </li>
          ))}

        </ul>

        <hr />

        <div className="total-container">

          <h1>Order Total:</h1>

          <div className="total-price-container">

            <FaRupeeSign />

            <p testid="total-price">
              {totalPrice}
            </p>

          </div>

        </div>

        <button
          type="button"
          className="payment-button"
          onClick={onClickPayment}
        >
          Place Order
        </button>

      </div>

      <Footer />
    </>
  )
}

export default Cart