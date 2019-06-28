import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { MDBNavLink, MDBBtn, MDBSpinner } from 'mdbreact';
import { bindActionCreators } from 'redux';
import * as gamesActions from '../../../../ducks/games';
import '../../styles.css';

export class Edit extends Component {
  static propTypes = {};

  componentDidMount() {
    const { gameCreatedAt, actions } = this.props;
    if (!gameCreatedAt) {
      actions.createGame();
    }
  }

  render() {
    const { games, gameCreationInProgress, gameCreationError } = this.props;
    console.log('hey');
    return (
      <React.Fragment>
        <div className='rightBordered'>
          <h3>Создать игру</h3>
          <MDBNavLink to={`/admin/games/create`}>
            <MDBBtn color='unique' className='admin-buttons'>
              Создать игру
            </MDBBtn>
          </MDBNavLink>
        </div>
      </React.Fragment>
    );
  }
}

const mapStateToProps = ({ games }) => ({
  gameCreationInProgress: games.gameCreationInProgress,
  gameCreationError: games.gameCreationError,
  gameCreatedAt: games.gameCreatedAt
});

const mapDispatchToProps = dispatch => ({
  actions: bindActionCreators({ ...gamesActions }, dispatch)
});

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(Edit);
