import { combineReducers } from 'redux';
import { reducer as form } from 'redux-form';
import balance from './balance';
import auth from './auth';

export default combineReducers({
  auth,
  balance,
  form
});
