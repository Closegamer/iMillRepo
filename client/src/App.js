import React, { Component } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import socketIOClient from 'socket.io-client';
import Navigator from './containers/Navigator';
import LoginForm from './containers/Login';
import BalanceForm from './containers/Balance';
import Routes from './Routes';
import setInterceptors from './utils/setInterceptors';
import { loadUser } from './ducks/auth';
import { ToastContainer } from 'mdbreact';

import './App.css';
// Redux
import { Provider } from 'react-redux';
import store from './store';

setInterceptors();

export class App extends Component {
  constructor() {
    super();
    this.state = {
      endpoint: 'localhost:4001',
      color: 'white'
    };
  }

  send = () => {
    const socket = socketIOClient(this.state.endpoint);
    socket.emit('change color', this.state.color); // change 'red' to this.state.color
  };

  setColor = color => {
    this.setState({ color });
  };

  componentDidMount() {
    loadUser();
    const socket = socketIOClient(this.state.endpoint);
    setInterval(this.send(), 1000);
    socket.on('change color', col => {
      document.body.style.backgroundColor = col;
    });
  }

  render() {
    return (
      <Provider store={store}>
        <Router>
          <div className='app'>
            <Navigator />
            <br />
            <br />
            <button onClick={() => this.send()}>Change Color</button>
            <button id='blue' onClick={() => this.setColor('blue')}>
              Blue
            </button>
            <button id='red' onClick={() => this.setColor('red')}>
              Red
            </button>
            <Routes />
            <LoginForm />
            <BalanceForm />
            <ToastContainer
              hideProgressBar={true}
              newestOnTop={true}
              autoClose={3000}
            />
          </div>
        </Router>
      </Provider>
    );
  }
}

export default App;
