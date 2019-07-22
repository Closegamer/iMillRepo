import React, { Fragment, useEffect } from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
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

const App = () => {
  useEffect(() => {
    store.dispatch(loadUser());
  }, []);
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
};

export default App;
