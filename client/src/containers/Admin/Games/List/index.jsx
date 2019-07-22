import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { MDBNavLink, MDBBtn, MDBSpinner } from 'mdbreact';
import { bindActionCreators } from 'redux';
import * as gamesActions from '../../../../ducks/games';
import '../../styles.css';

const uploadDir = 'http://localhost:5000/upload/';

export class List extends Component {
  static propTypes = {};

  componentDidMount() {
    const { gamesLoadedAt, actions } = this.props;
    actions.loadGames();
  }

  render() {
    const { games, gamesLoadingInProgress, gamesLoadingError } = this.props;

    if (!!gamesLoadingError) return <div>{gamesLoadingError}</div>;

    if (gamesLoadingInProgress) return <MDBSpinner />;

    return (
      <React.Fragment>
        {!games[0] ? (
          <div>Нету</div>
        ) : (
          <div className='monitor-cont'>
            <h4>Все Игры</h4>
            <table className='table table-striped text-center'>
              <thead>
                <tr>
                  <th scope='col'>HumanId</th>
                  <th scope='col'>BigPic</th>
                  <th scope='col'>Caption</th>
                  <th scope='col'>MarketPrice</th>
                  <th scope='col'>CurrentPrice</th>
                  <th scope='col'>TotalIncome</th>
                  <th scope='col'>Status</th>
                  <th scope='col'>Duration</th>
                  <th scope='col'>BetSize</th>
                  <th scope='col'>SingleStep</th>
                  <th scope='col'>AutoBetting</th>
                  <th scope='col'>Actions</th>
                </tr>
              </thead>
              <tbody>
                {games.map((game, index) => {
                  return (
                    <tr key={index}>
                      <td>{game.humanId}</td>
                      <td>
                        {game.bigPic && game.bigPic.guid && game.bigPic.ext && (
                          <img
                            width={90}
                            height={90}
                            src={`${uploadDir}${game.bigPic.guid}${
                              game.bigPic.ext
                            }`}
                          />
                        )}
                      </td>
                      <td>{game.caption}</td>
                      <td>{game.marketPrice}</td>
                      <td>{game.currentPrice}</td>
                      <td>{game.totalIncome}</td>
                      <td>{game.status}</td>
                      <td>{game.duration}</td>
                      <td>{game.betSize}</td>
                      <td>{game.singleStep}</td>
                      <td>{game.autoBetting}</td>
                      <td>
                        {game.status == 'open' && (
                          <React.Fragment>
                            <MDBBtn color='dark-green' rounded outline disabled>
                              Пуск
                            </MDBBtn>
                            <MDBBtn color='blue-grey' rounded outline>
                              Пауза
                            </MDBBtn>
                            <MDBBtn color='pink' rounded outline>
                              Стоп
                            </MDBBtn>
                          </React.Fragment>
                        )}
                        {game.status == 'paused' && (
                          <React.Fragment>
                            <MDBBtn color='dark-green' rounded outline>
                              Пуск
                            </MDBBtn>
                            <MDBBtn color='blue-grey' rounded outline disabled>
                              Пауза
                            </MDBBtn>
                            <MDBBtn color='pink' rounded outline>
                              Стоп
                            </MDBBtn>
                          </React.Fragment>
                        )}
                        {game.status == 'closed' && (
                          <React.Fragment>
                            <MDBBtn color='dark-green' rounded outline disabled>
                              Пуск
                            </MDBBtn>
                            <MDBBtn color='blue-grey' rounded outline disabled>
                              Пауза
                            </MDBBtn>
                            <MDBBtn color='pink' rounded outline disabled>
                              Стоп
                            </MDBBtn>
                          </React.Fragment>
                        )}
                      </td>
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
