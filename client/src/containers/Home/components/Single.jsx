import React, { Component } from 'react';
import {
  MDBCard,
  MDBCardUp,
  MDBCardBody,
  MDBAvatar,
  MDBRotatingCard,
  MDBIcon
} from 'mdbreact';
import '../styles.css';

class Single extends Component {
  state = {
    flipped: false
  };

  handleFlipping = () => {
    this.setState({ flipped: !this.state.flipped });
  };

  render() {
    const singleGame = this.props.props;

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
              src='https://mdbootstrap.com/img/Photos/Others/photo7.jpg'
              alt=''
            />
          </MDBCardUp>
          <MDBAvatar className='mx-auto white' circle>
            <img
              src='https://mdbootstrap.com/img/Photos/Avatars/img%20(20).jpg'
              alt=''
              className='rounded-circle'
            />
          </MDBAvatar>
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
            <a
              href='#!'
              className='rotate-btn'
              data-card='card-1'
              onClick={this.handleFlipping}
            >
              <MDBIcon icon='redo' /> Подробности...
            </a>
          </MDBCardBody>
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
              data-card='card-1'
              onClick={this.handleFlipping}
            >
              <MDBIcon icon='undo' /> Click here to rotate back
            </a>
          </MDBCardBody>
        </MDBCard>
      </MDBRotatingCard>
    );
  }
}

export default Single;
