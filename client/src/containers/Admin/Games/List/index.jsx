import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { MDBNavLink, MDBBtn, MDBSpinner } from 'mdbreact';
import { bindActionCreators } from 'redux';
import * as gamesActions from '../../../../ducks/games';

export class List extends Component {
  static propTypes = {};

  componentDidMount() {
    const { gamesLoadedAt, actions } = this.props;
    if (!gamesLoadedAt) {
      actions.loadGames();
    }
  }

  render() {
    const { games, gamesLoadingInProgress, gamesLoadingError } = this.props;

    console.log(games);

    if (!!gamesLoadingError) return <div>{gamesLoadingError}</div>;

    if (gamesLoadingInProgress) return <MDBSpinner />;

    return (
      <React.Fragment>
        <div>
          Игры
          <MDBNavLink to={`/admin/games/create`}>
            <MDBBtn color='unique' className='admin-buttons'>
              Создать игру
            </MDBBtn>
          </MDBNavLink>
          <MDBNavLink to={`/admin/games/list`}>
            <MDBBtn color='unique' className='admin-buttons'>
              Все игры
            </MDBBtn>
          </MDBNavLink>
          <MDBNavLink to={`/admin/games/edit`}>
            <MDBBtn color='unique' className='admin-buttons'>
              Редактировать игру
            </MDBBtn>
          </MDBNavLink>
          <MDBNavLink to={`/admin/games/remove`}>
            <MDBBtn color='unique' className='admin-buttons'>
              Удалить игру
            </MDBBtn>
          </MDBNavLink>
        </div>
        {!games[0] ? (
          <div>Нету</div>
        ) : (
          <div>
            {games.map((game, index) => {
              return <div key={index}>{game.humanId}</div>;
            })}
          </div>
        )}
      </React.Fragment>
    );
  }
}

const mapStateToProps = ({ games }) => ({
  games: games.list,
  gamesLoadingInProgress: games.gamesLoadingInProgress,
  gamesLoadingError: games.gamesLoadingError,
  gamesLoadedAt: games.gamesLoadedAt
});

const mapDispatchToProps = dispatch => ({
  actions: bindActionCreators({ ...gamesActions }, dispatch)
});

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(List);
