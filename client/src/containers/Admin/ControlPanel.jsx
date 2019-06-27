import React from 'react';
import { MDBContainer, MDBRow, MDBCol } from 'mdbreact';
import styles from './styles.css';

const ControlPanel = () => {
  return (
    <MDBContainer className={'admin-cont'} fluid>
      <MDBRow>
        <MDBCol xs='12' sm='3' md='3' lg='3' xl='3'>
          Админка - панель управления
        </MDBCol>
      </MDBRow>
    </MDBContainer>
  );
};

export default ControlPanel;
