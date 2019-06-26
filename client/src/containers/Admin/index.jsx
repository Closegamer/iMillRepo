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

import AdminPanel from './components/AdminPanel';

function Page(props) {
  return (
    <React.Fragment>
      <AdminPanel />
    </React.Fragment>
  );
}

Page.propTypes = {};

export default Page;
