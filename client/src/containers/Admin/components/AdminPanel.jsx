import React from 'react';
import PropTypes from 'prop-types';
import { MDBContainer, MDBRow, MDBCol, MDBBtn } from 'mdbreact';
import styles from '../styles.css';

const updateGrid = () => {
  console.log('grid is updated');
  return <div />;
};

const createGame = () => {
  console.log('game is created');
  return <div />;
};

const AdminPanel = props => {
  const { handleSubmit, submitting, error, classes, toggleFormType } = props;
  console.log(props);
  return (
    <MDBContainer className={'admin-cont'} fluid>
      <MDBRow>
        <MDBCol xs='12' sm='3' md='3' lg='3' xl='3'>
          <MDBBtn color='unique' onClick={updateGrid}>
            Обновить сетку
          </MDBBtn>
          <MDBBtn color='unique' onClick={createGame}>
            Создать игру
          </MDBBtn>
        </MDBCol>
      </MDBRow>
    </MDBContainer>
  );
};

export default AdminPanel;
