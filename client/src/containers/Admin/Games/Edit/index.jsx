import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import {
  MDBNavLink,
  MDBBtn,
  MDBSpinner,
  MDBContainer,
  MDBRow,
  MDBCol
} from 'mdbreact';
import { bindActionCreators } from 'redux';
import * as gamesActions from '../../../../ducks/games';
import Form from './Form';
import '../../styles.css';

export class Edit extends Component {
  static propTypes = {};

  componentDidMount() {
    const { gameCreatedAt, actions, match } = this.props;

    const humanId = match.params.humanId;
    if (humanId) {
      actions.loadGame(humanId);
    }
  }

  onSubmit = values => {
    const { actions, history } = this.props;
    return actions.createGame(values).then(result => {
      if (result.success) {
        history.replace('/admin/games/list');
      }
    });
  };

  render() {
    const {
      games,
      gameCreationInProgress,
      gameCreationError,
      loadedGame,
      loadedGameInProgress,
      match
    } = this.props;

    const humanId = match.params.humanId;

    if (!!humanId && (!loadedGame || loadedGameInProgress)) {
      return <MDBSpinner />;
    }

    let initialValues = null;
    if (humanId && loadedGame) {
      initialValues = loadedGame;
    } else {
      initialValues = {
        duration: '30',
        autoBetting: 'Да',
        betSize: '10',
        singleStep: 1
      };
    }
    return (
      <div className='monitor-cont'>
        {humanId && <h3>Редактировать игру</h3>}
        {!humanId && <h3>Новая</h3>}
        <MDBContainer>
          <MDBRow>
            <MDBCol size='4'>
              <Form onSubmit={this.onSubmit} initialValues={initialValues} />
            </MDBCol>
          </MDBRow>
        </MDBContainer>
      </div>
    );
  }
}

const mapStateToProps = ({ games }) => ({
  gameCreationInProgress: games.gameCreationInProgress,
  gameCreationError: games.gameCreationError,
  gameCreatedAt: games.gameCreatedAt,

  loadedGame: games.loadedGame,
  loadedGameInProgress: games.loadedGameInProgress
});

const mapDispatchToProps = dispatch => ({
  actions: bindActionCreators({ ...gamesActions }, dispatch)
});

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(Edit);
