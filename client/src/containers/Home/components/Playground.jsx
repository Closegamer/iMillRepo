import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { MDBNavLink, MDBBtn, MDBSpinner } from 'mdbreact';
import { bindActionCreators } from 'redux';
import * as playgroundActions from '../../../ducks/playground';
import Single from './Single';
import '../styles.css';

export class Playground extends Component {
  static propTypes = {};

  componentDidMount() {
    const { gamesLoadedAt, actions } = this.props;
    if (!gamesLoadedAt) {
      actions.loadGames();
    }
  }

  render() {
    const {
      playground,
      gamesLoadingInProgress,
      gamesLoadingError
    } = this.props;

    if (!!gamesLoadingError) return <div>{gamesLoadingError}</div>;

    if (gamesLoadingInProgress) return <MDBSpinner />;
    return (
      <React.Fragment>
        <Single props={this.props} />
      </React.Fragment>
    );
  }
}

const mapStateToProps = ({ playground }) => ({
  playground: playground.list,
  gamesLoadingInProgress: playground.gamesLoadingInProgress,
  gamesLoadingError: playground.gamesLoadingError,
  gamesLoadedAt: playground.gamesLoadedAt
});

const mapDispatchToProps = dispatch => ({
  actions: bindActionCreators({ ...playgroundActions }, dispatch)
});

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(Playground);
