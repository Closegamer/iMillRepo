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

const CREATING_GAME_START = `${prefix}/CREATING_GAME_START`;
const CREATING_GAME_SUCCEED = `${prefix}/CREATING_GAME_SUCCEED`;
const CREATING_GAME_FAILED = `${prefix}/CREATING_GAME_FAILED`;
const CREATING_GAME_CANCELED = `${prefix}/CREATING_GAME_CANCELED`;

// Loading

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

// Creation

const createGameStart = () => ({
  type: CREATING_GAME_START
});

const createGameSucceed = game => ({
  type: CREATING_GAME_SUCCEED,
  game,
  fetchedAt: Date.now()
});

const createGameFailed = error => ({
  type: CREATING_GAME_FAILED,
  error
});

const createGameCanceled = () => ({
  type: CREATING_GAME_CANCELED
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

export const createGame = () => (dispatch, getState) => {
  console.log('ducks games createGame');
  dispatch(createGameStart());
  return axios
    .post('/api/admin/games/create')
    .then(response => {
      console.log('hey1');
      dispatch(createGameSucceed(response.data.games));
    })
    .catch(error => {
      dispatch(createGameFailed(error.message));
    });
};

const initialState = Immutable({
  gamesLoadingInProgress: false,
  gamesLoadingError: '',
  gamesLoadedAt: 0,
  gameCreationInProgress: false,
  gameCreationError: '',
  gameCreatedAt: 0,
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

    case CREATING_GAME_START:
      return Immutable.merge(state, {
        gameCreationInProgress: true,
        gameCreationError: ''
      });

    case CREATING_GAME_SUCCEED:
      return Immutable.merge(state, {
        gameCreatedAt: action.fetchedAt,
        gameCreationInProgress: false,
        gameCreationError: ''
      });

    case CREATING_GAME_FAILED:
      return Immutable.merge(state, {
        gameCreationInProgress: false,
        gameCreationError: action.error
      });

    case CREATING_GAME_CANCELED:
      return Immutable.merge(state, {
        gameCreationInProgress: false,
        gameCreationError: action.error
      });
    default:
      return state;
  }
}
