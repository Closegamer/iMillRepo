import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { MDBBtn, MDBSpinner, MDBAlert, MDBIcon } from 'mdbreact';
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

  statusChange = (humanId, values) => {
    console.log('new status for game ' + humanId + ': ', values);
    // const { actions, history } = this.props;
    // return actions.createGame(values).then(result => {
    //   if (result.success) {
    //     history.replace('/admin/games/list');
    //   }
    // });
  };

  handleReactor = (humanId, values) => {
    console.log('reactor status for ' + humanId + ': ', values);
  };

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
                  <th scope='col'>Reactor</th>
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
                        {game.reactor == 'on' && (
                          <MDBBtn
                            color='danger'
                            rounded
                            size='sm'
                            onClick={e =>
                              this.handleReactor(game.humanId, 'stop')
                            }
                          >
                            Остановить
                          </MDBBtn>
                        )}
                        {game.reactor == 'off' && (
                          <MDBBtn
                            color='success'
                            rounded
                            size='sm'
                            onClick={e =>
                              this.handleReactor(game.humanId, 'start')
                            }
                          >
                            Запустить
                          </MDBBtn>
                        )}
                        {!game.reactor && (
                          <MDBAlert color='warning'>Problems!</MDBAlert>
                        )}
                      </td>
                      <td>
                        {game.status == 'await' && (
                          <React.Fragment>
                            <MDBBtn
                              color='dark-green'
                              rounded
                              size='sm'
                              onClick={e =>
                                this.statusChange(game.humanId, 'open')
                              }
                            >
                              <MDBIcon icon='play' />
                            </MDBBtn>
                            <MDBBtn
                              color='blue-grey'
                              rounded
                              disabled
                              outline
                              size='sm'
                            >
                              <MDBIcon icon='pause' />
                            </MDBBtn>
                            <MDBBtn
                              disabled
                              color='pink'
                              rounded
                              size='sm'
                              outline
                            >
                              <MDBIcon icon='stop' />
                            </MDBBtn>
                          </React.Fragment>
                        )}
                        {game.status == 'open' && (
                          <React.Fragment>
                            <MDBBtn
                              color='dark-green'
                              rounded
                              outline
                              disabled
                              size='sm'
                            >
                              <MDBIcon icon='play' />
                            </MDBBtn>
                            <MDBBtn
                              color='blue-grey'
                              rounded
                              size='sm'
                              onClick={e =>
                                this.statusChange(game.humanId, 'paused')
                              }
                            >
                              <MDBIcon icon='pause' />
                            </MDBBtn>
                            <MDBBtn
                              color='pink'
                              rounded
                              size='sm'
                              onClick={e =>
                                this.statusChange(game.humanId, 'closed')
                              }
                            >
                              <MDBIcon icon='stop' />
                            </MDBBtn>
                          </React.Fragment>
                        )}
                        {game.status == 'paused' && (
                          <React.Fragment>
                            <MDBBtn
                              color='dark-green'
                              rounded
                              size='sm'
                              onClick={e =>
                                this.statusChange(game.humanId, 'open')
                              }
                            >
                              <MDBIcon icon='play' />
                            </MDBBtn>
                            <MDBBtn
                              color='blue-grey'
                              rounded
                              outline
                              disabled
                              size='sm'
                            >
                              <MDBIcon icon='pause' />
                            </MDBBtn>
                            <MDBBtn
                              color='pink'
                              rounded
                              size='sm'
                              onClick={e =>
                                this.statusChange(game.humanId, 'closed')
                              }
                            >
                              <MDBIcon icon='stop' />
                            </MDBBtn>
                          </React.Fragment>
                        )}
                        {game.status == 'closed' && (
                          <React.Fragment>
                            <MDBBtn
                              color='dark-green'
                              rounded
                              outline
                              disabled
                              size='sm'
                            >
                              <MDBIcon icon='play' />
                            </MDBBtn>
                            <MDBBtn
                              color='blue-grey'
                              rounded
                              outline
                              disabled
                              size='sm'
                            >
                              <MDBIcon icon='pause' />
                            </MDBBtn>
                            <MDBBtn
                              color='pink'
                              rounded
                              outline
                              disabled
                              size='sm'
                            >
                              <MDBIcon icon='stop' />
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
