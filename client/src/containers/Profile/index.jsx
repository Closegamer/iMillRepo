import React, { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import * as gamesActions from "../../ducks/games";
import * as usersActions from "../../ducks/users";
import { Route, Switch } from "react-router-dom";
// import Form from "./Form";

import { MDBContainer, MDBRow, MDBCol, MDBBtn, MDBNavLink } from "mdbreact";
import "./styles.css";

const Lost = () => <div>404</div>;

export class Profile extends Component {
  render() {
    const { match } = this.props;

    return (
      <div className="mdb-skin">
        <MDBContainer className={"admin-cont"} fluid>
          <MDBRow>
            <MDBCol>
              <h3>Профиль пользователя</h3>
            </MDBCol>
          </MDBRow>
          <MDBRow></MDBRow>
        </MDBContainer>
      </div>
    );
  }
}

Profile.propTypes = {};

const mapStateToProps = ({ games, users }) => ({
  games: games.list,
  gamesLoadingInProgress: games.gamesLoadingInProgress,
  gamesLoadingError: games.gamesLoadingError,
  gameCreationInProgress: games.gameCreationInProgress,
  gameCreationError: games.gameCreationError,
  users: users.list,
  usersLoadingInProgress: users.usersLoadingInProgress,
  usersLoadingError: users.usersLoadingError
});

const mapDispatchToProps = dispatch => ({
  actions: bindActionCreators({ ...gamesActions, ...usersActions }, dispatch)
});

export default connect(mapStateToProps, mapDispatchToProps)(Profile);
