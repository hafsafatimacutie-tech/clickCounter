import './index.css'

import {Component} from 'react'

class ClickCounter extends Component {
  state = {count: 0}

  onClick = () => {
    this.setState(prevState => {
      console.log(`increment clicked ${prevState.count}`)

      return {count: prevState.count + 1}
    })
  }

  render() {
    const {count} = this.state
    return (
      <div className='container'>
        <h1>
          The Button has been clicked <span className='count'> {count} </span>
          times
        </h1>
        <p>click the button to increase the count!</p>
        <button className='button' onClick={this.onClick}>
          click me
        </button>
      </div>
    )
  }
}
export default ClickCounter
