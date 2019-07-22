import React, { Component } from 'react';
import {
  MDBCard,
  MDBCardUp,
  MDBCardBody,
  MDBRotatingCard,
  MDBIcon,
  MDBBtn
} from 'mdbreact';
import '../styles.css';

class Single extends Component {
  state = {
    flipped: false
  };

  handleFlipping = () => {
    this.setState({ flipped: !this.state.flipped });
  };

  raisePrice = values => {
    console.log('the price is up for: ', values);
  };

  render() {
    const singleGame = this.props.game;

    const index = this.props.index;

    const uploadDir = 'http://localhost:5000/upload/';

    const colStyle = {
      height: 530,
      fontSize: 12
    };

    return (
      <MDBRotatingCard
        flipped={this.state.flipped}
        className='text-center'
        style={colStyle}
      >
        <MDBCard className='face front'>
          <MDBCardUp>
            <img
              className='card-img-top'
              src={`${uploadDir}${singleGame.bigPic.guid}${
                singleGame.bigPic.ext
              }`}
              alt={singleGame.caption}
            />
          </MDBCardUp>
          <MDBCardBody>
            <h4 className='font-weight-bold mb-3'>{singleGame.caption}</h4>
            <p className='font-weight-bold blue-text'>
              №: {singleGame.humanId}
            </p>
            <p className='font-weight-bold blue-text' />
            <p className='font-weight-bold blue-text'>
              {singleGame.currentPrice} руб.
            </p>
            <p className='font-weight-bold blue-text'>
              Статус: {singleGame.status}
            </p>
            <p className='font-weight-bold blue-text'>
              Период: {singleGame.duration} сек
            </p>
            <p className='font-weight-bold blue-text'>
              Цена участия: {singleGame.betSize} руб.
            </p>
            {singleGame.status == 'open' ||
              (singleGame.status == 'paused' && (
                <p className='font-weight-bold blue-text'>
                  На финише: {singleGame.winner}
                </p>
              ))}

            {singleGame.status == 'closed' && (
              <p className='font-weight-bold blue-text'>
                Победил: {singleGame.winner}
              </p>
            )}

            <a
              href='#!'
              className='rotate-btn'
              data-card={`card-${index}`}
              onClick={this.handleFlipping}
            >
              <MDBIcon icon='redo' /> Подробности...
            </a>
          </MDBCardBody>
          {singleGame.status == 'open' && (
            <MDBBtn
              color='unique'
              onClick={e => this.raisePrice(singleGame.humanId)}
            >
              Поднять
            </MDBBtn>
          )}
          {singleGame.status == 'paused' && (
            <MDBBtn color='grey' disabled>
              Остановлено
            </MDBBtn>
          )}
          {singleGame.status == 'closed' && (
            <MDBBtn color='grey' disabled>
              Продано!
            </MDBBtn>
          )}
        </MDBCard>
        <MDBCard className='face back'>
          <MDBCardBody>
            <h4 className='font-weight-bold'>Описалово</h4>
            <hr />
            <p>Рыночная цена: {singleGame.marketPrice} руб.</p>
            <p>{singleGame.description}</p>
            <hr />

            <a
              href='#!'
              className='rotate-btn'
              data-card={`card-${index}`}
              onClick={this.handleFlipping}
            >
              <MDBIcon icon='undo' /> Перевернуть обратно
            </a>
          </MDBCardBody>
        </MDBCard>
      </MDBRotatingCard>
    );
  }
}

export default Single;
