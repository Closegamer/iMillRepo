import React, { Component, useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import socketIOClient from 'socket.io-client';
import Navigator from './containers/Navigator';
import LoginForm from './containers/Login';
import BalanceForm from './containers/Balance';
import Routes from './Routes';
import setInterceptors from './utils/setInterceptors';
import { loadUser } from './ducks/auth';
import * as playgroundActions from './ducks/playground';
import * as gameActions from './ducks/games';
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
    };
  }

  // send = () => {
  //   const socket = socketIOClient(this.state.endpoint);
  //   socket.emit('change color', this.state.color);
  // };

  // setColor = color => {
  //   this.setState({ color });
  // };

  setAlert = msg => {
    const socket = socketIOClient(this.state.endpoint);
    socket.emit('alert', msg);
  };

  componentDidMount() {
    store.dispatch(loadUser());

    const socket = socketIOClient(this.state.endpoint);

    // setInterval(this.send(), 1000);

    socket.on('alert', msg => {
      alert(msg);
    });
    socket.on('gameAppear', game => {
      store.dispatch(playgroundActions.gameAppear(game));
    });
    socket.on('gameDemolition', humanId => {
      store.dispatch(playgroundActions.gameDemolition(humanId));
    });
    socket.on('gameStatusChange', shuttle => {
      store.dispatch(
        playgroundActions.gameStatusChange(shuttle[0], shuttle[1])
      );
    });
    socket.on('gameCardUpdate', game => {
      store.dispatch(playgroundActions.gameCardUpdate(game));
    });
    socket.on('adminGameOverNotice', game => {
      store.dispatch(gameActions.adminGameOverNotice(game));
    });
    socket.on('timerSync', game => {
      store.dispatch(playgroundActions.timerSync(game));
    });
    socket.on('autobetExe', shuttle => {
      console.log('autobetExe app: ', shuttle);
    });
    socket.on('playgroundRefresh', game => {
      store.dispatch(playgroundActions.refresh(game));
    });
  }

  render() {
    return (
      <Provider store={store}>
        <Router>
          <div className='app'>
            <Navigator />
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
