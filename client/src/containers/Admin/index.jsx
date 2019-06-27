import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import * as gamesActions from '../../ducks/games';
import { withRouter } from 'react-router-dom';
import { Route, Switch } from 'react-router-dom';
import { loadGames, createGames } from '../../ducks/games';

import { MDBContainer, MDBRow, MDBCol, MDBBtn, MDBNavLink } from 'mdbreact';
import './styles.css';

const Games = () => (
  <div>
    Игры
    <MDBNavLink to={`/admin/games/create`}>
      <MDBBtn color='unique' className='admin-buttons' onClick={createGames}>
        Создать игру
      </MDBBtn>
    </MDBNavLink>
    <MDBNavLink to={`/admin/games/list`}>
      <MDBBtn color='unique' className='admin-buttons' onClick={loadGames}>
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
);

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
    const { match } = this.props;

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

export default Admin;
