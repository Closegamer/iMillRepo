import React from 'react';
import axios from 'axios';
import Immutable from 'seamless-immutable';
import { SubmissionError } from 'redux-form';
import { toast, MDBIcon } from 'mdbreact';
import { Playground } from '../containers/Home/components/Playground';
import { setBalanceSuccess } from './balance';

const prefix = 'playground';

const LOADING_GAMES_START = `${prefix}/LOADING_GAMES_START`;
const LOADING_GAMES_SUCCEED = `${prefix}/LOADING_GAMES_SUCCEED`;
const LOADING_GAMES_FAILED = `${prefix}/LOADING_GAMES_FAILED`;
const LOADING_GAMES_CANCELED = `${prefix}/LOADING_GAMES_CANCELED`;

const GAME_CONTRIBUTE_START = `${prefix}/GAME_CONTRIBUTE_START`;
const GAME_CONTRIBUTE_SUCCEED = `${prefix}/GAME_CONTRIBUTE_SUCCEED`;
const GAME_CONTRIBUTE_FAILED = `${prefix}/GAME_CONTRIBUTE_FAILED`;
const GAME_CONTRIBUTE_CANCELED = `${prefix}/GAME_CONTRIBUTE_CANCELED`;

// Game contribute

const gameContributeStart = () => ({
  type: GAME_CONTRIBUTE_START
});

const gameContributeSucceed = game => ({
  type: GAME_CONTRIBUTE_SUCCEED,
  game
});

const gameContributeFailed = error => ({
  type: GAME_CONTRIBUTE_FAILED,
  error
});

const gameContributeCanceled = () => ({
  type: GAME_CONTRIBUTE_CANCELED
});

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

export const gameContribution = singleGame => (dispatch, getState) => {
  console.log('gameContribution is here');
  dispatch(gameContributeStart());
  return axios
    .post('/api/playground/contribute', {
      singleGame,
      user: getState().auth.user._id
    })
    .then(response => {
      console.log(response);
      dispatch(gameContributeSucceed(response.data.updatedGame));
      dispatch(
        setBalanceSuccess({
          balance: { value: response.data.balance }
        })
      );
      return response.data;
    })
    .catch(error => {
      dispatch(gameContributeFailed(error.message));
    });
};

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
  gameContributionInProgress: false,
  gameContributionError: '',
  gameContributedAt: 0,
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
    case GAME_CONTRIBUTE_START:
      return Immutable.merge(state, {
        gameContributionInProgress: true,
        gameContributionError: ''
      });

    case GAME_CONTRIBUTE_SUCCEED:
      return Immutable.merge(state, {
        gameContributionInProgress: false,
        list: Immutable.flatMap(state.list, singleGame => {
          if (singleGame.humanId == action.game.humanId) {
            return {
              ...singleGame,
              currentPrice: action.game.currentPrice
            };
          } else {
            return singleGame;
          }
        })
      });

    case GAME_CONTRIBUTE_FAILED:
      return Immutable.merge(state, {
        gameContributionInProgress: false,
        gameContributionError: action.error
      });

    case GAME_CONTRIBUTE_CANCELED:
      return Immutable.merge(state, {
        gameContributionInProgress: false,
        gameContributionError: action.error
      });
    default:
      return state;
  }
}
