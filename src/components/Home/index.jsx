import {useEffect, useState, useCallback} from 'react'
import Cookies from 'js-cookie'
import {BsFilterLeft} from 'react-icons/bs'
import {Oval} from 'react-loader-spinner'

import Header from '../Header'
import Footer from '../Footer'
import AllRestaurants from '../AllRestaurants'

import './index.css'

const sortByOptions = [
  {
    id: 0,
    displayText: 'Lowest',
    value: 'Lowest',
  },
  {
    id: 1,
    displayText: 'Highest',
    value: 'Highest',
  },
]

const Home = () => {
  const [offers, setOffers] = useState([])

  const [restaurants, setRestaurants] = useState([])

  const [offersLoading, setOffersLoading] = useState(true)

  const [restaurantsLoading, setRestaurantsLoading] = useState(true)

  const [currentSlide, setCurrentSlide] = useState(0)

  const [activeOptionId, setActiveOptionId] = useState(0)

  const [activePage, setActivePage] = useState(1)

  const LIMIT = 9

  // GET OFFERS

  const getOffers = async () => {
    setOffersLoading(true)

    try {
      const jwtToken = Cookies.get('jwt_token')

      const url =
        'https://apis.ccbp.in/restaurants-list/offers'

      const options = {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      }

      const response = await fetch(url, options)

      const data = await response.json()

      if (response.ok === true) {
        setOffers(data.offers)
      }
    } catch (error) {
      console.log(error)
    }

    setOffersLoading(false)
  }

  // GET RESTAURANTS

  const getRestaurants = useCallback(async () => {
    setRestaurantsLoading(true)

    try {
      const jwtToken = Cookies.get('jwt_token')

      const offset = (activePage - 1) * LIMIT

      const activeOption = sortByOptions.find(
        eachOption => eachOption.id === activeOptionId,
      )

      const url = `https://apis.ccbp.in/restaurants-list?offset=${offset}&limit=${LIMIT}&sort_by_rating=${activeOption.value}`

      const options = {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      }

      const response = await fetch(url, options)

      const data = await response.json()

      if (response.ok === true) {
        setRestaurants(data.restaurants)
      }
    } catch (error) {
      console.log(error)
    }

    setRestaurantsLoading(false)
  }, [activeOptionId, activePage])

  // INITIAL LOAD

  useEffect(() => {
    const loadOffers = async () => {
      await getOffers()
    }

    loadOffers()
  }, [])

  // RESTAURANTS LOAD

  useEffect(() => {
    getRestaurants()
  }, [getRestaurants])

  // AUTO SLIDER

  useEffect(() => {
    if (offers.length > 0) {
      const interval = setInterval(() => {
        setCurrentSlide(prevState => {
          if (prevState === offers.length - 1) {
            return 0
          }

          return prevState + 1
        })
      }, 3000)

      return () => clearInterval(interval)
    }
  }, [offers])

  // SORT

  const onChangeSortBy = event => {
    setActiveOptionId(Number(event.target.value))
  }

  // NEXT PAGE

  const onClickNextPage = () => {
    if (activePage < 4) {
      setActivePage(prevState => prevState + 1)
    }
  }

  // PREVIOUS PAGE

  const onClickPreviousPage = () => {
    if (activePage > 1) {
      setActivePage(prevState => prevState - 1)
    }
  }

  // OFFERS LOADER

  const renderOffersLoader = () => (
    <div
      testid="restaurants-offers-loader"
      className="loader-container"
    >
      <Oval
        color="gold"
        height={40}
        width={50}
      />
    </div>
  )

  // RESTAURANTS LOADER

  const renderRestaurantsLoader = () => (
    <div
      testid="restaurants-list-loader"
      className="loader-container"
    >
      <Oval
        color="gold"
        height={40}
        width={50}
      />
    </div>
  )

  return (
    <>
      <Header />

      <div className="home-container">

        {/* OFFERS */}

        <div className="offers-container">

          {offersLoading ? (
            renderOffersLoader()
          ) : (
            offers.length > 0 && (
              <img
                src={offers[currentSlide].image_url}
                alt="offer"
                className="offer-image"
              />
            )
          )}

        </div>

        {/* RESTAURANTS HEADER */}

        <div className="restaurants-header">

          <div>

            <h1 className="restaurants-title">
              Popular Restaurants
            </h1>

            <p className="restaurants-description">
              Select Your favourite restaurant special dish and make your day
              happy...
            </p>

          </div>

          <div className="sort-container">

            <BsFilterLeft className="filter-icon" />

            <p className="sort-text">
              Sort by
            </p>

            <select
              className="sort-select"
              value={activeOptionId}
              onChange={onChangeSortBy}
            >

              {sortByOptions.map(eachOption => (
                <option
                  key={eachOption.id}
                  value={eachOption.id}
                >
                  {eachOption.displayText}
                </option>
              ))}

            </select>

          </div>

        </div>

        <hr className="separator" />

        {/* RESTAURANTS */}

        {restaurantsLoading ? (
          renderRestaurantsLoader()
        ) : (
          <ul className="restaurants-list">

            {restaurants.map(eachRestaurant => (
              <AllRestaurants
                key={eachRestaurant.id}
                restaurantDetails={eachRestaurant}
              />
            ))}

          </ul>
        )}

        {/* PAGINATION */}

        <div className="pagination-container">

          <button
            type="button"
            testid="pagination-left-button"
            className="pagination-button"
            onClick={onClickPreviousPage}
          >
            {'<'}
          </button>

          <p className="page-number">

            <span testid="active-page-number">
              {activePage}
            </span>

            {' '}of 4

          </p>

          <button
            type="button"
            testid="pagination-right-button"
            className="pagination-button"
            onClick={onClickNextPage}
          >
            {'>'}
          </button>

        </div>

      </div>

      <Footer />
    </>
  )
}

export default Home