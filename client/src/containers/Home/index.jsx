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
import Playground from './components/Playground';

function Page(props) {
  return (
    <React.Fragment>
      {/* <Intro /> */}
      <Playground />
    </React.Fragment>
  );
}

Page.propTypes = {};

export default Page;
