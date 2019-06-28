import React from 'react';
import axios from 'axios';
import Immutable from 'seamless-immutable';
import { SubmissionError } from 'redux-form';
import { toast, MDBIcon } from 'mdbreact';

const prefix = 'games_for_admin';

const LOADING_GAMES_START = `${prefix}/LOADING_GAMES_START`;
const LOADING_GAMES_SUCCEED = `${prefix}/LOADING_GAMES_SUCCEED`;
const LOADING_GAMES_FAILED = `${prefix}/LOADING_GAMES_FAILED`;
const LOADING_GAMES_CANCELED = `${prefix}/LOADING_GAMES_CANCELED`;

const loadGamesStart = () => ({
  type: LOADING_GAMES_START
});

const loadGamesSucceed = games => ({
  type: LOADING_GAMES_SUCCEED,
  games,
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
    .get('/api/admin/games/list')
    .then(response => {
      dispatch(loadGamesSucceed(response.data.games));
    })
    .catch(error => {
      dispatch(loadGamesFailed(error.message));
    });
};

export const createGames = () => (dispatch, getState) => {
  console.log('ducks games createGames');
  dispatch(loadGamesStart());
  return axios
    .get('/api/admin/games/create')
    .then(response => {
      dispatch(loadGamesSucceed(response.data.games));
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
        list: action.games,
        gamesLoadedAt: action.fetchedAt,
        gamesLoadingInProgress: false,
        gamesLoadingError: ''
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
