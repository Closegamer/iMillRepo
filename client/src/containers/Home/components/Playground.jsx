import React from 'react';
import { MDBContainer, MDBRow, MDBCol } from 'mdbreact';
import styles from '../styles.css';
import Single from './Single';

const Playground = () => {
  return (
    <MDBContainer className={'playground-cont'} fluid>
      <MDBRow>
        <MDBCol xs='12' sm='3' md='3' lg='3' xl='3'>
          <Single />
        </MDBCol>
        <MDBCol xs='12' sm='3' md='3' lg='3' xl='3'>
          <Single />
        </MDBCol>
        <MDBCol xs='12' sm='3' md='3' lg='3' xl='3'>
          <Single />
        </MDBCol>
        <MDBCol xs='12' sm='3' md='3' lg='3' xl='3'>
          <Single />
        </MDBCol>
      </MDBRow>
      <MDBRow>
        <MDBCol xs='12' sm='3' md='3' lg='3' xl='3'>
          <Single />
        </MDBCol>
        <MDBCol xs='12' sm='3' md='3' lg='3' xl='3'>
          <Single />
        </MDBCol>
        <MDBCol xs='12' sm='3' md='3' lg='3' xl='3'>
          <Single />
        </MDBCol>
        <MDBCol xs='12' sm='3' md='3' lg='3' xl='3'>
          <Single />
        </MDBCol>
      </MDBRow>
      <MDBRow>
        <MDBCol xs='12' sm='3' md='3' lg='3' xl='3'>
          <Single />
        </MDBCol>
        <MDBCol xs='12' sm='3' md='3' lg='3' xl='3'>
          <Single />
        </MDBCol>
        <MDBCol xs='12' sm='3' md='3' lg='3' xl='3'>
          <Single />
        </MDBCol>
        <MDBCol xs='12' sm='3' md='3' lg='3' xl='3'>
          <Single />
        </MDBCol>
      </MDBRow>
    </MDBContainer>
  );
};

export default Playground;
