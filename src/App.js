import './App.css'

import {Component} from 'react'
import {Route, Switch, Redirect, BrowserRouter} from 'react-router-dom'

import LoginForm from './Components/LoginForm'
import Home from './Components/Home'
import Trending from './Components/Trending'
import Gaming from './Components/Gaming'
import VideoItemDetails from './Components/VideoItemDetails'
import SavedVideos from './Components/SavedVideos'
import ProtectedRoute from './Components/ProtectedRoute'

import SavedVideosContext from './Context/SavedVideosContext'

class App extends Component {
  state = {
    savedVideos: [],
  }

  addVideo = video => {
    this.setState(prevState => {
      const isAlreadySaved = prevState.savedVideos.find(
        each => each.id === video.id,
      )

      if (isAlreadySaved) {
        return null
      }

      return {
        savedVideos: [...prevState.savedVideos, video],
      }
    })
  }

  removeVideo = id => {
    this.setState(prevState => ({
      savedVideos: prevState.savedVideos.filter(each => each.id !== id),
    }))
  }

  render() {
    const {savedVideos} = this.state

    return (
      <SavedVideosContext.Provider
        value={{
          savedVideos,
          addVideo: this.addVideo,
          removeVideo: this.removeVideo,
        }}
      >
        <BrowserRouter>
          <Switch>
            <Route exact path="/login" component={LoginForm} />

            <ProtectedRoute exact path="/" component={Home} />
            <ProtectedRoute exact path="/trending" component={Trending} />
            <ProtectedRoute exact path="/gaming" component={Gaming} />
            <ProtectedRoute
              exact
              path="/videos/:id"
              component={VideoItemDetails}
            />
            <ProtectedRoute
              exact
              path="/saved-videos"
              component={SavedVideos}
            />

            <Redirect to="/" />
          </Switch>
        </BrowserRouter>
      </SavedVideosContext.Provider>
    )
  }
}

export default App
