import React, { Component, useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import socketIOClient from 'socket.io-client';
import Navigator from './containers/Navigator';
import LoginForm from './containers/Login';
import BalanceForm from './containers/Balance';
import Routes from './Routes';
import setInterceptors from './utils/setInterceptors';
import { loadUser } from './ducks/auth';
import { loadGames } from './ducks/playground';
import { MDBBtn } from 'mdbreact';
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
      endpoint: 'localhost:4001'
      // color: 'green'
    };
  }

  send = () => {
    const socket = socketIOClient(this.state.endpoint);
    socket.emit('change color', this.state.color); // change 'red' to this.state.color
  };

  setColor = color => {
    this.setState({ color });
  };

  setAlert = msg => {
    const socket = socketIOClient(this.state.endpoint);
    // alert(msg);
    socket.emit('alert', msg);
  };

  componentDidMount() {
    store.dispatch(loadUser());

    const socket = socketIOClient(this.state.endpoint);
    setInterval(this.send(), 1000);
    socket.on('change color', col => {
      document.body.style.backgroundColor = col;
    });
    socket.on('alert', msg => {
      alert(msg);
    });
    socket.on('gameAppear', () => {
      store.dispatch(loadGames());
    });
    socket.on('gameDemolition', () => {
      store.dispatch(loadGames());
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
            <MDBBtn onClick={() => this.send()}>Send</MDBBtn>
            <MDBBtn
              color='primary'
              id='blue'
              onClick={() => this.setColor('blue')}
            >
              Blue
            </MDBBtn>
            <MDBBtn
              color='danger'
              id='red'
              onClick={() => this.setColor('red')}
            >
              Red
            </MDBBtn>
            <MDBBtn
              color='success'
              onClick={() => this.setAlert('Good job, mister!')}
            >
              Alert: Good job!
            </MDBBtn>
            <MDBBtn
              color='success'
              onClick={() => this.setAlert('Another alert message!')}
            >
              Alert: Another alert!
            </MDBBtn>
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
