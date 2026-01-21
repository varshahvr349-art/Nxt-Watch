import './index.css'

import {Component} from 'react'

import {Link} from 'react-router-dom'

import Cookies from 'js-cookie'

import Loader from 'react-loader-spinner'

import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import {FaMoon, FaFire} from 'react-icons/fa'

import {IoMdHome} from 'react-icons/io'

import {FiAlignJustify, FiLogOut} from 'react-icons/fi'

import {BsBrightnessHigh} from 'react-icons/bs'

import Popup from 'reactjs-popup'

import 'reactjs-popup/dist/index.css'

const apiStatusValues = {
  initial: 'INITIAL',
  failure: 'FAILURE',
  success: 'SUCCESS',
  in_progress: 'IN_PROGRESS',
}

class Trending extends Component {
  state = {
    apiStatus: apiStatusValues.initial,

    videosList: [],

    lightTheme: true,
  }

  onClickChangeTheme = () => {
    this.setState(prevState => ({lightTheme: !prevState.lightTheme}))
  }

  componentDidMount = () => {
    this.getListOfAllVideos()
  }

  getListOfAllVideos = async () => {
    const jwtToken = Cookies.get('jwt_token')

    this.setState({apiStatus: apiStatusValues.in_progress})
    const apiUrl = 'https://apis.ccbp.in/videos/trending'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)

    if (response.ok) {
      const data = await response.json()
      const newVideosList = data.videos.map(each => ({
        id: each.id,
        title: each.title,
        thumbnailUrl: each.thumbnail_url,
        channel: each.channel,
        viewCount: each.view_count,
        publishedAt: each.published_at,
      }))
      this.setState({
        videosList: newVideosList,
        apiStatus: apiStatusValues.success,
      })
    } else {
      this.setState({apiStatus: apiStatusValues.failure})
    }
  }

  renderSuccessView = () => {
    const {videosList, lightTheme} = this.state

    return (
      <div className="video-list-container">
        {videosList.map(each => (
          <Link
            to={`/videos/${each.id}`}
            key={each.id}
            className={lightTheme ? 'linkItem' : 'darkthemelinkItem'}
          >
            <div className="video-card">
              <img
                className="thumnail-con"
                alt="video thumbnail"
                src={each.thumbnailUrl}
              />
              <div className="basic-video-details-con">
                <div>
                  <img
                    src={each.channel.profile_image_url}
                    alt="channel logo"
                    className="profile-img"
                  />
                </div>
                <div>
                  <p className={lightTheme ? 'title' : 'title2'}>
                    {each.title}
                  </p>
                  <p className="channel-name">{each.channel.name}</p>
                  <p className="viewCount">
                    {each.viewCount} . {each.publishedAt}
                  </p>
                </div>
              </div>
            </div>
          </Link>
        ))}

        {videosList.length === 0 && (
          <div className="No-search-view-con">
            <img
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png "
              alt="no videos"
              className="failure-img"
            />
            <h3>No Search results Found</h3>
            <p>Try different Key words or remove search filter</p>

            <button
              className="retry-btn"
              onClick={this.getListOfAllVideos}
              type="button"
            >
              Retry
            </button>
          </div>
        )}
      </div>
    )
  }

  renderFailureView = () => (
    <div className="failure-view-con">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png"
        alt="failure view"
        className="failure-img"
      />
      <h3>Oops! Something Went Wrong</h3>
      <p>We are having some trouble to complete your request.</p>
      <p>Please try again.</p>
      <button
        className="retry-btn"
        onClick={this.getListOfAllVideos}
        type="button"
      >
        Retry
      </button>
    </div>
  )

  renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderApiStatusView = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusValues.success:
        return this.renderSuccessView()
      case apiStatusValues.failure:
        return this.renderFailureView()
      case apiStatusValues.in_progress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  onClickConfirm = () => {
    const {history} = this.props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  render() {
    const {lightTheme} = this.state

    return (
      <div className="home-container">
        <div
          className={lightTheme ? 'header' : 'darkHeader'}
          data-testid="home"
        >
          <div className="website-logo-con">
            <img
              src={
                lightTheme
                  ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                  : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
              }
              alt="nxt watch logo"
              className="light-theme-logo"
            />
          </div>

          <div className="header-items">
            <button
              className="moon-btn"
              data-testid="theme"
              onClick={this.onClickChangeTheme}
              type="button"
            >
              {lightTheme ? (
                <FaMoon className="moon-icon" />
              ) : (
                <BsBrightnessHigh className="brightness-icon" />
              )}
            </button>

            <img
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
              alt="profile"
              className="profile-img"
            />

            <Popup
              modal
              trigger={
                <button type="button" className="logout-btn">
                  Logout
                </button>
              }
            >
              {confirm => (
                <div className="popup-con">
                  <p>Are you sure you want to logout?</p>
                  <div className="buttons">
                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={() => confirm()}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      className="confirm-btn"
                      onClick={this.onClickConfirm}
                    >
                      Confirm
                    </button>
                  </div>
                </div>
              )}
            </Popup>
          </div>

          <div className="header-items2">
            <button className="moon-btn" type="button">
              <FaMoon className="moon-icon" />
            </button>
            <FiAlignJustify className="moon-icon" />
            <button className="logout-btn2" type="button">
              <FiLogOut className="moon-icon" />
            </button>
          </div>
        </div>

        <div className={lightTheme ? 'body' : 'dark-body'}>
          <div className={lightTheme ? 'left-part' : 'dark-left-part'}>
            <div className="box1">
              <div className="home-icon">
                <IoMdHome className="home" />
                <Link
                  to="/"
                  className={lightTheme ? 'linkItem' : 'darkthemelinkItem'}
                >
                  <p className="home-tab">Home</p>
                </Link>
              </div>

              <div className="home-icon">
                <FaFire className="home" />
                <Link
                  to="/trending"
                  className={lightTheme ? 'linkItem' : 'darkthemelinkItem'}
                >
                  <p className="home-tab">Trending</p>
                </Link>
              </div>

              <div className="home-icon">
                <Link
                  to="/gaming"
                  className={lightTheme ? 'linkItem' : 'darkthemelinkItem'}
                >
                  <p className="home-tab">Gaming</p>
                </Link>
              </div>

              <div className="home-icon">
                <Link
                  to="/saved-videos"
                  className={lightTheme ? 'linkItem' : 'darkthemelinkItem'}
                >
                  <p className="home-tab">Saved Videos</p>
                </Link>
              </div>
            </div>

            <div className="box2">
              <p>CONTACT US</p>
              <div className="website-logos">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                  alt="facebook logo"
                  className="web-logo"
                />
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                  alt="twitter logo"
                  className="web-logo"
                />
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                  alt="linkdin"
                  className="web-logo"
                />
              </div>
              <p className="enjy">
                Enjoy! Now to see your channels and reccommendations!
              </p>
            </div>
          </div>

          <div
            className={
              lightTheme ? 'trending-right-part' : 'trending-dark-right-part'
            }
          >
            <div
              className={
                lightTheme ? 'trending-heading' : 'dark-trending-heading'
              }
            >
              <div
                className={lightTheme ? 'trending-fire' : 'dark-trending-fire'}
              >
                <FaFire className="fire-icon" />
              </div>
              <h1
                className={
                  lightTheme ? 'trending-heading' : 'dark-trending-heading'
                }
              >
                Trending
              </h1>
            </div>

            <div>{this.renderApiStatusView()}</div>
          </div>
        </div>
      </div>
    )
  }
}

export default Trending
