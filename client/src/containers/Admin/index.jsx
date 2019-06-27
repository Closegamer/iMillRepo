import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import * as gamesActions from '../../ducks/games';
import { withRouter } from 'react-router-dom';
import { Route, Switch } from 'react-router-dom';
import { loadGames } from '../../ducks/games';
import Games from './Games';

import { MDBContainer, MDBRow, MDBCol, MDBBtn, MDBNavLink } from 'mdbreact';
import './styles.css';

const Users = () => (
  <div>
    Пользователи
    <MDBNavLink to={`/admin/users/list`}>
      <MDBBtn color='unique' className='admin-buttons'>
        Все пользователи
      </MDBBtn>
    </MDBNavLink>
    <MDBNavLink to={`/admin/users/create`}>
      <MDBBtn color='unique' className='admin-buttons'>
        Создать
      </MDBBtn>
    </MDBNavLink>
    <MDBNavLink to={`/admin/users/edit`}>
      <MDBBtn color='unique' className='admin-buttons'>
        Редактировать
      </MDBBtn>
    </MDBNavLink>
    <MDBNavLink to={`/admin/users/block`}>
      <MDBBtn color='unique' className='admin-buttons'>
        Заблокировать
      </MDBBtn>
    </MDBNavLink>
  </div>
);

const Lost = () => <div>404</div>;

export class Admin extends Component {
  render() {
    const {
      match,
      games,
      gamesLoadingInProgress,
      gamesLoadingError
    } = this.props;

    return (
      <div className='mdb-skin'>
        <MDBContainer className={'admin-cont'} fluid>
          <MDBRow>
            <MDBCol>
              <h3>Админка - панель управления</h3>
            </MDBCol>
          </MDBRow>
          <MDBRow>
            <MDBCol size='3' className='rightBordered'>
              <MDBNavLink to={`${match.path}/games`}>
                <MDBBtn color='unique' className='admin-buttons'>
                  Игры
                </MDBBtn>
              </MDBNavLink>
              <MDBNavLink to={`${match.path}/users`}>
                <MDBBtn color='unique' className='admin-buttons'>
                  Пользователи
                </MDBBtn>
              </MDBNavLink>
            </MDBCol>
            <MDBCol size='9'>
              <Switch>
                <Route path={`${match.path}/`} exact component={Games} />
                <Route path={`${match.path}/games`} component={Games} />
                {/* <Route path={`${match.path}/games/create`} component={Form} /> */}
                {/* <Route
                  path={`${match.path}/games/create/:id`}
                  component={Form}
                /> */}
                <Route path={`${match.path}/users`} component={Users} />
                <Route component={Lost} />
              </Switch>
            </MDBCol>
          </MDBRow>
        </MDBContainer>
      </div>
    );
  }
}

Admin.propTypes = {};

const mapStateToProps = ({ games }) => ({
  games: games.list,
  gamesLoadingInProgress: games.gamesLoadingInProgress,
  gamesLoadingError: games.gamesLoadingError
});

const mapDispatchToProps = dispatch => ({
  actions: bindActionCreators({ ...gamesActions }, dispatch)
});

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(Admin);
