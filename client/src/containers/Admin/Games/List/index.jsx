import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { MDBNavLink, MDBBtn, MDBSpinner } from 'mdbreact';
import { bindActionCreators } from 'redux';
import * as gamesActions from '../../../../ducks/games';
import '../../styles.css';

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

    if (!!gamesLoadingError) return <div>{gamesLoadingError}</div>;

    if (gamesLoadingInProgress) return <MDBSpinner />;

    return (
      <React.Fragment>
        <div className='rightBordered'>
          <h3>Управление играми</h3>
          <br />
          <div
            className='btn-group btn-group-lg'
            role='group'
            aria-label='Games admin buttons'
          >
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
        </div>
        {!games[0] ? (
          <div>Нету</div>
        ) : (
          <div className='monitor-cont'>
            <h4>Все Игры</h4>
            <table className='table table-striped text-center'>
              <thead>
                <tr>
                  <th scope='col'>HumanId</th>
                  <th scope='col'>MarketPrice</th>
                  <th scope='col'>CurrentPrice</th>
                  <th scope='col'>TotalIncome</th>
                  <th scope='col'>Status</th>
                  <th scope='col'>Duration</th>
                  <th scope='col'>AutoBetting</th>
                </tr>
              </thead>
              <tbody>
                {games.map((game, index) => {
                  return (
                    <tr key={index}>
                      <td>{game.humanId}</td>
                      <td>{game.marketPrice}</td>
                      <td>{game.currentPrice}</td>
                      <td>{game.totalIncome}</td>
                      <td>{game.status}</td>
                      <td>{game.duration}</td>
                      <td>{game.autoBetting}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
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
