import './index.css'

import {Component} from 'react'

import {Link} from 'react-router-dom'

import Cookies from 'js-cookie'

import Loader from 'react-loader-spinner'

import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import {FaMoon, FaFire} from 'react-icons/fa'

import {IoMdHome} from 'react-icons/io'

import {FiAlignJustify, FiLogOut} from 'react-icons/fi'

import ReactPlayer from 'react-player'

import {BiLike, BiDislike} from 'react-icons/bi'

import {BsBrightnessHigh} from 'react-icons/bs'

import Popup from 'reactjs-popup'

import 'reactjs-popup/dist/index.css'

import SavedVideosContext from '../../Context/SavedVideosContext'

const apiStatusValues = {
  initial: 'INITIAL',
  failure: 'FAILURE',
  success: 'SUCCESS',
  in_progress: 'IN_PROGRESS',
}

class VideoItemDetails extends Component {
  state = {
    apiStatus: apiStatusValues.initial,

    videosDetails: [],

    lightTheme: true,
    likeColour: false,
    dislikeColour: false,
  }

  onClickLike = () => {
    this.setState(prevState => ({likeColour: !prevState.likeColour}))
  }

  onClickDislike = () => {
    this.setState(prevState => ({dislikeColour: !prevState.dislikeColour}))
  }

  onClickChangeTheme = () => {
    this.setState(prevState => ({lightTheme: !prevState.lightTheme}))
  }

  componentDidMount = () => {
    this.getListOfAllVideos()
  }

  getListOfAllVideos = async () => {
    const {match} = this.props
    const {id} = match.params
    const jwtToken = Cookies.get('jwt_token')

    this.setState({apiStatus: apiStatusValues.in_progress})
    const apiUrl = `https://apis.ccbp.in/videos/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)

    if (response.ok) {
      const data = await response.json()
      const newVideoDetails = {
        id: data.video_details.id,
        title: data.video_details.title,
        videoUrl: data.video_details.video_url,
        thumbnailUrl: data.video_details.thumbnail_url,
        channel: data.video_details.channel,
        viewCount: data.video_details.view_count,
        publishedAt: data.video_details.published_at,
        description: data.video_details.description,
      }
      this.setState({
        videosDetails: newVideoDetails,
        apiStatus: apiStatusValues.success,
      })
    } else {
      this.setState({apiStatus: apiStatusValues.failure})
    }
  }

  renderSuccessView = () => {
    const {videosDetails, likeColour, dislikeColour} = this.state

    return (
      <div className="videoitem-list-container">
        <div>
          <ReactPlayer url={videosDetails.videoUrl} className="video" />
          <p className="vTitle">{videosDetails.title}</p>
          <div className="view-count-and-like-dislike-saved-vedios-con">
            <p>
              {videosDetails.viewCount} Views. {videosDetails.publishedAt}
            </p>
            <div className="video-props">
              <button type="button" className="lc" onClick={this.onClickLike}>
                <BiLike className={likeColour ? 'liked-icon' : 'icon'} />
                Like
              </button>

              <button
                type="button"
                className="lc"
                onClick={this.onClickDislike}
              >
                <BiDislike
                  className={dislikeColour ? 'disliked-icon' : 'icon'}
                />
                Dislike
              </button>

              <SavedVideosContext.Consumer>
                {value => {
                  const {addVideo, removeVideo, savedVideos} = value

                  const isSaved = savedVideos.some(
                    each => each.id === videosDetails.id,
                  )

                  const onClicksave = () => {
                    if (isSaved) {
                      removeVideo(videosDetails.id)
                    } else {
                      addVideo(videosDetails)
                    }
                  }

                  return (
                    <div className="lc">
                      <button type="button" onClick={onClicksave}>
                        {isSaved ? 'Saved' : 'Save'}
                      </button>
                    </div>
                  )
                }}
              </SavedVideosContext.Consumer>
            </div>
          </div>

          <hr />

          <div className="basic-videoitem-details-con">
            <div>
              <img
                src={videosDetails.channel.profile_image_url}
                alt="channel logo"
                className="profile-img"
              />
            </div>
            <div>
              <p className="channel-name">{videosDetails.channel.name}</p>
              <p>{videosDetails.channel.subscriber_count} subscribers</p>
              <p className="description">{videosDetails.description}</p>
            </div>
          </div>
        </div>

        {videosDetails.length === 0 && (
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
            <div>{this.renderApiStatusView()}</div>
          </div>
        </div>
      </div>
    )
  }
}

export default VideoItemDetails
