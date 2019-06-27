import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { loadGames } from '../../ducks/admin';
import { withRouter } from 'react-router-dom';
import { Route, Switch } from 'react-router-dom';

import { MDBContainer, MDBRow, MDBCol, MDBBtn, MDBNavLink } from 'mdbreact';
import './styles.css';

const Games = () => (
  <div>
    Игры
    <MDBNavLink to={`/admin/games/create`}>
      <MDBBtn color='unique' className='admin-buttons'>
        Создать игру
      </MDBBtn>
    </MDBNavLink>
  </div>
);
const Users = () => <div>Пользователи</div>;
const Lost = () => <div>404</div>;

export class Admin extends Component {
  render() {
    const { games, match } = this.props;

    return (
      <div className='mdb-skin'>
        <MDBContainer className={'admin-cont'} fluid>
          <MDBRow>
            <MDBCol>
              <h3>Админка - панель управления</h3>
            </MDBCol>
          </MDBRow>
          <MDBRow>
            <MDBCol size='3'>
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

const mapStateToProps = ({ games }) => ({
  games
});

const mapDispatchToProps = dispatch => ({
  loadGames: bindActionCreators(loadGames, dispatch)
});

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(withRouter(Admin));
