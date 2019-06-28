import React from 'react';
import axios from 'axios';
import Immutable from 'seamless-immutable';
import { SubmissionError } from 'redux-form';
import { toast, MDBIcon } from 'mdbreact';
import { Playground } from '../containers/Home/components/Playground';

const prefix = 'playground';

const LOADING_GAMES_START = `${prefix}/LOADING_GAMES_START`;
const LOADING_GAMES_SUCCEED = `${prefix}/LOADING_GAMES_SUCCEED`;
const LOADING_GAMES_FAILED = `${prefix}/LOADING_GAMES_FAILED`;
const LOADING_GAMES_CANCELED = `${prefix}/LOADING_GAMES_CANCELED`;

const loadGamesStart = () => ({
  type: LOADING_GAMES_START
});

const loadGamesSucceed = playground => ({
  type: LOADING_GAMES_SUCCEED,
  playground,
  fetchedAt: Date.now()
});

const loadGamesFailed = error => ({
  type: LOADING_GAMES_FAILED,
  error
});

const loadGamesCanceled = () => ({
  type: LOADING_GAMES_CANCELED
});

export const loadGames = () => (dispatch, getState) => {
  dispatch(loadGamesStart());
  return axios
    .get('/api/playground')
    .then(response => {
      dispatch(loadGamesSucceed(response.data.playground));
    })
    .catch(error => {
      dispatch(loadGamesFailed(error.message));
    });
};

const initialState = Immutable({
  gamesLoadingInProgress: false,
  gamesLoadingError: '',
  gamesLoadedAt: 0,
  list: []
});

// Reducer
export default function reducer(state = initialState, action = {}) {
  switch (action.type) {
    case LOADING_GAMES_START:
      return Immutable.merge(state, {
        gamesLoadingInProgress: true,
        gamesLoadingError: ''
      });

    case LOADING_GAMES_SUCCEED:
      return Immutable.merge(state, {
        gamesLoadedAt: action.fetchedAt,
        gamesLoadingInProgress: false,
        gamesLoadingError: '',
        list: action.playground
      });

    case LOADING_GAMES_FAILED:
      return Immutable.merge(state, {
        gamesLoadingInProgress: false,
        gamesLoadingError: action.error
      });

    case LOADING_GAMES_CANCELED:
      return Immutable.merge(state, {
        gamesLoadingInProgress: false,
        gamesLoadingError: action.error
      });
    default:
      return state;
  }
}
