import {Link} from 'react-router-dom'
import {FaStar} from 'react-icons/fa'

import './index.css'

const AllRestaurants = props => {
  const {restaurantDetails} = props

  const {
    id,
    name,
    cuisine,
    image_url,
    user_rating,
  } = restaurantDetails

  return (
    <li testid="restaurant-item" className="restaurant-item">

      <Link to={`/restaurant/${id}`} className="restaurant-link">

        <img
          src={image_url}
          alt="restaurant"
          className="restaurant-image"
        />

        <div className="restaurant-content">

          <h1 className="restaurant-name">
            {name}
          </h1>

          <p className="restaurant-cuisine">
            {cuisine}
          </p>

          <div className="rating-container">

            <FaStar className="star-icon" />

            <p className="rating">
              {user_rating.rating}
            </p>

            <p className="reviews">
              ({user_rating.total_reviews} ratings)
            </p>

          </div>

        </div>

      </Link>

    </li>
  )
}

export default AllRestaurants