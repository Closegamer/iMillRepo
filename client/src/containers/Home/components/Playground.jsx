import React from 'react';
import { MDBContainer, MDBRow, MDBCol } from 'mdbreact';
import styles from '../styles.css';

const Playground = () => {
  return (
    <MDBContainer className={'playground-cont'}>
      <MDBRow>
        <MDBCol size='3' sm='12' md='3' lg='3' xl='3'>
          .col-3
        </MDBCol>
        <MDBCol size='3' sm='12' md='3' lg='3' xl='3'>
          .col-3
        </MDBCol>
        <MDBCol size='3' sm='12' md='3' lg='3' xl='3'>
          .col-3
        </MDBCol>
        <MDBCol size='3' sm='12' md='3' lg='3' xl='3'>
          .col-3
        </MDBCol>
      </MDBRow>
    </MDBContainer>
  );
};

export default Playground;
