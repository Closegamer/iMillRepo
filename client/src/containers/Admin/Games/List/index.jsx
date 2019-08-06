import React, { Component } from 'react';
import { connect } from 'react-redux';
import { MDBBtn, MDBSpinner, MDBAlert, MDBIcon } from 'mdbreact';
import { bindActionCreators } from 'redux';
import * as gamesActions from '../../../../ducks/games';
import socketIOClient from 'socket.io-client';
import '../../styles.css';
import store from '../../../../store';

const uploadDir = 'http://localhost:5000/upload/';

export class List extends Component {
  constructor() {
    super();
    this.state = {
      endpoint: 'localhost:4001'
    };
  }
  static propTypes = {};

  componentDidMount() {
    const { actions } = this.props;
    actions.loadGames();
  }

  statusChange = (humanId, newStatus) => {
    const { actions } = this.props;
    const socket = socketIOClient(this.state.endpoint);
    actions.gameStatusChange(humanId, newStatus);
    if (newStatus === 'paused') {
      socket.emit('gameToPause', null);
    } else if (newStatus === 'opened') {
      socket.emit('gameToStart', null);
    } else if (newStatus === 'closed') {
      socket.emit('gameToStop', null);
    }
  };

  deleteCurrentGame = humanId => {
    const { actions } = this.props;
    actions.deleteGame(humanId);
    actions.loadGames();

    const socket = socketIOClient(this.state.endpoint);
    socket.emit('gameDemolition', null);
  };

  reactorSwitch = (humanId, reactorSwitch) => {
    const { actions } = this.props;
    actions.gameReactorSwitch(humanId, reactorSwitch);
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
                            alt={game.caption}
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
                        {game.reactor === 'on' && game.status !== 'closed' && (
                          <MDBBtn
                            color='success'
                            rounded
                            size='sm'
                            onClick={e =>
                              this.reactorSwitch(game.humanId, 'off')
                            }
                          >
                            стоп
                          </MDBBtn>
                        )}
                        {game.reactor === 'off' && game.status !== 'closed' && (
                          <MDBBtn
                            color='danger'
                            rounded
                            size='sm'
                            onClick={e =>
                              this.reactorSwitch(game.humanId, 'on')
                            }
                          >
                            пуск
                          </MDBBtn>
                        )}
                        {!game.reactor && (
                          <MDBAlert color='warning'>Problems!</MDBAlert>
                        )}
                      </td>
                      <td>
                        {game.status === 'holded' && (
                          <React.Fragment>
                            <MDBBtn
                              color='dark-green'
                              rounded
                              size='sm'
                              onClick={e =>
                                this.statusChange(game.humanId, 'opened')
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
                        {game.status === 'opened' && (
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
                        {game.status === 'paused' && (
                          <React.Fragment>
                            <MDBBtn
                              color='dark-green'
                              rounded
                              size='sm'
                              onClick={e =>
                                this.statusChange(game.humanId, 'opened')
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
                        {game.status === 'closed' && (
                          <React.Fragment>
                            <MDBBtn
                              color='red'
                              rounded
                              size='sm'
                              onClick={e =>
                                this.deleteCurrentGame(game.humanId)
                              }
                            >
                              <MDBIcon icon='times' />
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
