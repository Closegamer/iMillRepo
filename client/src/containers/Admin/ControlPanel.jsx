import React from 'react';
import { MDBContainer, MDBRow, MDBCol, MDBBtn } from 'mdbreact';
import './styles.css';

const showAllGames = () => {
  console.log('all games');
};

const ControlPanel = () => {
  return (
    <MDBContainer className={'admin-cont'} fluid>
      <MDBRow>
        <MDBCol size='3'>
          <h3>Админка - панель управления</h3>
        </MDBCol>
      </MDBRow>
      <MDBRow>
        <MDBCol size='3'>
          <MDBBtn color='unique' className='admin-buttons'>
            Пользователи
          </MDBBtn>
        </MDBCol>
      </MDBRow>
      <MDBRow>
        <MDBCol size='3'>
          <MDBBtn
            color='unique'
            className='admin-buttons'
            onClick={e => showAllGames()}
          >
            Игры
          </MDBBtn>
        </MDBCol>
      </MDBRow>
      <MDBRow>
        <MDBCol size='3'>
          <MDBBtn color='unique' className='admin-buttons'>
            Статистика
          </MDBBtn>
        </MDBCol>
      </MDBRow>
    </MDBContainer>
  );
};

export default ControlPanel;
