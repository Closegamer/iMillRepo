import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { MDBSpinner, MDBCol, MDBRow, MDBContainer } from 'mdbreact';
import { bindActionCreators } from 'redux';
import * as playgroundActions from '../../../ducks/playground';
import Single from './Single';
import '../styles.css';

export class Playground extends Component {
  static propTypes = {};

  componentDidMount() {
    const { gamesLoadedAt, actions } = this.props;
    console.log('props of playground: ', this.props);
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

    const allGames = this.props.playground;

    const allGamesCnt = allGames.length;

    if (!!gamesLoadingError) return <div>{gamesLoadingError}</div>;

    if (gamesLoadingInProgress) return <MDBSpinner />;

    const colStyle = {
      minHeight: 550,
      marginBottom: 25
    };

    return (
      <MDBContainer className='playground-cont' fluid>
        <MDBRow>
          {allGames.map((game, index) => {
            return (
              <MDBCol
                xs='12'
                sm='4'
                md='3'
                lg='2'
                xl='2'
                key={index}
                style={colStyle}
              >
                <Single game={game} index={index} />
              </MDBCol>
            );
          })}
        </MDBRow>
      </MDBContainer>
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
