import React, { Component } from 'react';
import {
  MDBCol,
  MDBRow,
  MDBCard,
  MDBCardUp,
  MDBCardBody,
  MDBAvatar,
  MDBRotatingCard,
  MDBIcon,
  MDBContainer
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
    const allGames = this.props.props.playground;

    const colStyle = { maxWidth: '22rem' };

    return (
      <MDBContainer className='playground-cont' fluid>
        <MDBRow>
          <MDBCol style={{ minHeight: '26rem' }}>
            {allGames.map((game, index) => {
              return (
                <div key={index}>
                  <MDBRotatingCard
                    flipped={this.state.flipped}
                    className='text-center h-100 w-100'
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
                        <h4 className='font-weight-bold mb-3'>
                          {game.caption}
                        </h4>
                        <p className='font-weight-bold blue-text'>
                          Лот №: {game.humanId}
                        </p>
                        <p className='font-weight-bold blue-text'>
                          Рыночная цена: {game.marketPrice} руб.
                        </p>
                        <p className='font-weight-bold blue-text'>
                          Текущая цена: {game.currentPrice} руб.
                        </p>
                        <p className='font-weight-bold blue-text'>
                          Статус игры: {game.status}
                        </p>
                        <p className='font-weight-bold blue-text'>
                          Период: {game.duration} сек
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
                        <p>{game.description}</p>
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
                </div>
              );
            })}
          </MDBCol>
        </MDBRow>
      </MDBContainer>
    );
  }
}

export default Single;
