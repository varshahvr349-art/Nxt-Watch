import './index.css'

import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'

class LoginForm extends Component {
  state = {
    username: '',
    password: '',
    errorMsg: '',
    showPassword: false,
  }

  userInput = event => {
    this.setState({username: event.target.value})
  }

  userPassword = event => {
    this.setState({password: event.target.value})
  }

  toggleShowPassword = () => {
    this.setState(prevState => ({showPassword: !prevState.showPassword}))
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userdetails = {username, password}
    const apiUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userdetails),
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.setState({errorMsg: '*Username and Password didnt match'})
    }
  }

  render() {
    const {username, password, errorMsg, showPassword} = this.state

    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <div className="login-container">
        <div className="login-container2">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            alt="logo-light-theme"
            className="light-theme-logo"
          />
          <form className="login-form" onSubmit={this.submitForm}>
            <label htmlFor="username">USERNAME</label>
            <input
              id="username"
              type="text"
              placeholder="Username"
              onChange={this.userInput}
              value={username}
            />

            <label htmlFor="password">PASSWORD</label>
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              placeholder="Password"
              onChange={this.userPassword}
              value={password}
            />

            <div className="checkbox-con">
              <input
                type="checkbox"
                className="checkbox"
                onChange={this.toggleShowPassword}
              />
              <label className="show-password">Show Password</label>
            </div>

            <button type="submit" className="login-btn">
              Login
            </button>

            {errorMsg && <p>{errorMsg}</p>}
          </form>
        </div>
      </div>
    )
  }
}

export default LoginForm
