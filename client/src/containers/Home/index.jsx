import React from 'react';
import PropTypes from 'prop-types';
import {
  MDBContainer,
  MDBBtn,
  MDBCard,
  MDBCardBody,
  MDBCardImage,
  MDBCardTitle,
  MDBCardText,
  MDBRow,
  MDBCol
} from 'mdbreact';

import Intro from './components/Intro';
import Recent from './components/Recent';

function Page(props) {
  return (
    <React.Fragment>
      <Intro />
      <Recent />
    </React.Fragment>
  );
}

Page.propTypes = {};

export default Page;
