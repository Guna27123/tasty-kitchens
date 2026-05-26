import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FaStar, FaRupeeSign} from 'react-icons/fa'
import {HiOutlineMinusSm} from 'react-icons/hi'
import {BsPlus} from 'react-icons/bs'
import {Oval} from 'react-loader-spinner'

import Header from '../Header'
import Footer from '../Footer'

import './index.css'

const RestaurantDetails = () => {
  const {id} = useParams()

  const [restaurantData, setRestaurantData] = useState(null)

  const [foodItems, setFoodItems] = useState([])

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getRestaurantDetails = async () => {
      setLoading(true)

      const jwtToken = Cookies.get('jwt_token')

      const url = `https://apis.ccbp.in/restaurants-list/${id}`

      const options = {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      }

      const response = await fetch(url, options)

      const data = await response.json()

      if (response.ok === true) {
        setRestaurantData(data)

        const updatedFoodItems = data.food_items.map(eachItem => ({
          id: eachItem.id,
          name: eachItem.name,
          cost: eachItem.cost,
          imageUrl: eachItem.image_url,
          rating: eachItem.rating,
          quantity: 0,
        }))

        setFoodItems(updatedFoodItems)
      }

      setLoading(false)
    }

    getRestaurantDetails()
  }, [id])

  // ADD ITEM

  const addCartItem = item => {
    const cartData =
      JSON.parse(localStorage.getItem('cartData')) || []

    const isItemExists = cartData.find(
      each => each.id === item.id,
    )

    let updatedCart

    if (isItemExists) {
      updatedCart = cartData.map(each => {
        if (each.id === item.id) {
          return {
            ...each,
            quantity: each.quantity + 1,
          }
        }

        return each
      })
    } else {
      updatedCart = [...cartData, item]
    }

    localStorage.setItem(
      'cartData',
      JSON.stringify(updatedCart),
    )
  }

  // INCREMENT

  const onIncreaseCount = idValue => {
    const updatedFoodItems = foodItems.map(eachItem => {
      if (eachItem.id === idValue) {
        const updatedItem = {
          ...eachItem,
          quantity: eachItem.quantity + 1,
        }

        addCartItem(updatedItem)

        return updatedItem
      }

      return eachItem
    })

    setFoodItems(updatedFoodItems)
  }

  // DECREMENT

  const onDecreaseCount = idValue => {
    const updatedFoodItems = foodItems.map(eachItem => {
      if (eachItem.id === idValue) {
        const updatedQuantity = eachItem.quantity - 1

        const updatedItem = {
          ...eachItem,
          quantity:
            updatedQuantity < 0 ? 0 : updatedQuantity,
        }

        return updatedItem
      }

      return eachItem
    })

    setFoodItems(updatedFoodItems)

    const cartData =
      JSON.parse(localStorage.getItem('cartData')) || []

    const updatedCart = cartData
      .map(eachItem => {
        if (eachItem.id === idValue) {
          return {
            ...eachItem,
            quantity: eachItem.quantity - 1,
          }
        }

        return eachItem
      })
      .filter(eachItem => eachItem.quantity > 0)

    localStorage.setItem(
      'cartData',
      JSON.stringify(updatedCart),
    )
  }

  // LOADER

  if (loading) {
    return (
      <div
        testid="restaurant-details-loader"
        className="loader-container"
      >
        <Oval
          color="gold"
          height={40}
          width={50}
        />
      </div>
    )
  }

  return (
    <>
      <Header />

      <div className="restaurant-details-container">

        {/* TOP SECTION */}

        <div className="restaurant-banner">

          <img
            src={restaurantData.image_url}
            alt="restaurant"
            className="restaurant-image"
          />

          <div className="restaurant-info">

            <h1 className="restaurant-name">
              {restaurantData.name}
            </h1>

            <p className="restaurant-cuisine">
              {restaurantData.cuisine}
            </p>

            <p className="restaurant-location">
              {restaurantData.location}
            </p>

            <div className="rating-cost-container">

              <div>

                <div className="rating-row">

                  <FaStar className="star-icon" />

                  <p>
                    {restaurantData.rating}
                  </p>

                </div>

                <p className="reviews-text">
                  {restaurantData.reviews_count}+ Ratings
                </p>

              </div>

              <hr className="vertical-line" />

              <div>

                <div className="rating-row">

                  <FaRupeeSign />

                  <p>
                    {restaurantData.cost_for_two}
                  </p>

                </div>

                <p className="reviews-text">
                  Cost for two
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* FOOD ITEMS */}

        <ul className="food-items-list">

          {foodItems.map(eachItem => (
            <li
              key={eachItem.id}
              testid="foodItem"
              className="food-item"
            >

              <img
                src={eachItem.imageUrl}
                alt={eachItem.name}
                className="food-image"
              />

              <div className="food-details">

                <h1 className="food-name">
                  {eachItem.name}
                </h1>

                <div className="food-cost">

                  <FaRupeeSign />

                  <p>
                    {eachItem.cost}
                  </p>

                </div>

                <div className="rating-row">

                  <FaStar className="star-icon" />

                  <p>
                    {eachItem.rating}
                  </p>

                </div>

                {eachItem.quantity === 0 ? (
                  <button
                    type="button"
                    className="add-button"
                    onClick={() =>
                      onIncreaseCount(eachItem.id)
                    }
                  >
                    Add
                  </button>
                ) : (
                  <div className="quantity-container">

                    <button
                      type="button"
                      testid="decrement-count"
                      className="quantity-button"
                      onClick={() =>
                        onDecreaseCount(eachItem.id)
                      }
                    >

                      <HiOutlineMinusSm />

                    </button>

                    <p testid="active-count">
                      {eachItem.quantity}
                    </p>

                    <button
                      type="button"
                      testid="increment-count"
                      className="quantity-button"
                      onClick={() =>
                        onIncreaseCount(eachItem.id)
                      }
                    >

                      <BsPlus />

                    </button>

                  </div>
                )}

              </div>

            </li>
          ))}

        </ul>

      </div>

      <Footer />
    </>
  )
}

export default RestaurantDetails