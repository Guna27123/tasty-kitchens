import {useState} from 'react'
import {Navigate, useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'

import './index.css'

const LoginForm = () => {
  const [username, setUsername] = useState('')

  const [password, setPassword] = useState('')

  const [showError, setShowError] = useState(false)

  const [errorMsg, setErrorMsg] = useState('')

  const navigate = useNavigate()

  const jwtToken = Cookies.get('jwt_token')

  // LOGIN SUCCESS

  const onSubmitSuccess = jwtTokenValue => {
    Cookies.set('jwt_token', jwtTokenValue, {
      expires: 30,
    })

    navigate('/', {replace: true})
  }

  // LOGIN FAILURE

  const onSubmitFailure = errorMessage => {
    setShowError(true)

    setErrorMsg(errorMessage)
  }

  // SUBMIT FORM

  const submitForm = async event => {
    event.preventDefault()

    const userDetails = {
      username,
      password,
    }

    const url = 'https://apis.ccbp.in/login'

    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)

    const data = await response.json()

    if (response.ok === true) {
      onSubmitSuccess(data.jwt_token)
    } else {
      onSubmitFailure(data.error_msg)
    }
  }

  // ALREADY LOGGED IN

  if (jwtToken !== undefined) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="login-container">

      <div className="login-card">

        <img
          src="https://cdn.corenexis.com/files/c/7913928720.png"
          alt="website logo"
          className="login-logo"
        />

        <h1 className="login-title">
          Tasty Kitchens
        </h1>

        <form
          className="login-form"
          onSubmit={submitForm}
        >

          <label
            className="label"
            htmlFor="username"
          >
            USERNAME
          </label>

          <input
            id="username"
            type="text"
            className="input"
            value={username}
            onChange={event =>
              setUsername(event.target.value)
            }
          />

          <label
            className="label"
            htmlFor="password"
          >
            PASSWORD
          </label>

          <input
            id="password"
            type="password"
            className="input"
            value={password}
            onChange={event =>
              setPassword(event.target.value)
            }
          />

          <button
            type="submit"
            className="login-button"
          >
            Login
          </button>

          {showError && (
            <p className="error-msg">
              *{errorMsg}
            </p>
          )}

        </form>

      </div>

      {/* <img
        src="https://cdn.corenexis.com/files/c/7913928720.png"
        alt="website login"
        className="login-image"
      /> */}

    </div>
  )
}

export default LoginForm