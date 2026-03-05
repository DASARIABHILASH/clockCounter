import {Component} from 'react'
import Clock from './components/Clock'
import './App.css'

class App extends Component {
  state = {isFavorite: false}
  change = () => {
    this.setState(prevState => ({isFavorite: !prevState.isFavorite}))
  }
  render() {
    const {isFavorite} = this.state
    return (
      <div className="app-container">
        <button type="button" className="toggle-button" onClick={this.change}>
          {isFavorite ? 'Hide Click ❤️' : 'Show Clock 💙'}
        </button>
        {isFavorite && <Clock />}
      </div>
    )
  }
}

export default App
