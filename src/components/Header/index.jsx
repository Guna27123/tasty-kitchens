import Cookies from 'js-cookie'
import {Link, useNavigate, useLocation} from 'react-router-dom'

import './index.css'

const Header = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login')
  }

  const isHomeActive = location.pathname === '/'
  const isCartActive = location.pathname === '/cart'

  return (
    <nav className="nav-header">

      <Link to="/" className="website-logo-container">
        <img
          src="https://cdn.corenexis.com/files/c/7913928720.png"
          alt="website logo"
          className="website-logo"
        />

        <h1 className="website-title">Tasty Kitchens</h1>
      </Link>

      <ul className="nav-menu">

        <li className="nav-item">
          <Link
            to="/"
            className={isHomeActive ? 'active-link' : 'nav-link'}
          >
            Home
          </Link>
        </li>

        <li className="nav-item">
          <Link
            to="/cart"
            className={isCartActive ? 'active-link' : 'nav-link'}
          >
            Cart
          </Link>
        </li>

        <li className="nav-item">
          <button
            type="button"
            className="logout-button"
            onClick={onClickLogout}
          >
            Logout
          </button>
        </li>

      </ul>
    </nav>
  )
}

export default Header