import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { toggleLoginForm, logout } from '../../ducks/auth';
import { withRouter } from 'react-router-dom';
import injectSheet from 'react-jss';
import logo from '../../img/logo.png';
import logoSM2 from '../../img/logo_sm2.png';
import WaveComponent from '../../components/WaveComponent';
import {
  MDBNavbarBrand,
  MDBInput,
  MDBNavbar,
  MDBNavbarNav,
  MDBNavItem,
  MDBNavLink,
  MDBDropdown,
  MDBDropdownToggle,
  MDBDropdownMenu,
  MDBDropdownItem,
  MDBIcon,
  MDBSideNavItem,
  MDBSideNavCat,
  MDBSideNavNav,
  MDBSideNav,
  MDBBtn
} from 'mdbreact';

export class Navigator extends Component {
  static propTypes = {
    toggleLoginForm: PropTypes.func.isRequired,
    isLoggedIn: PropTypes.bool.isRequired
  };

  state = {
    leftMenuIsOpen: false
  };

  toggleLeftMenu = () => {
    this.setState({
      leftMenuIsOpen: !this.state.leftMenuIsOpen
    });
  };

  render() {
    const specialCaseNavbarStyles = {
      WebkitBoxOrient: 'horizontal',
      flexDirection: 'row'
    };

    const { classes, isLoggedIn, user } = this.props;

    return (
      <div className='mdb-skin'>
        <MDBSideNav
          logo={logo}
          triggerOpening={this.state.leftMenuIsOpen}
          bg='https://mdbootstrap.com/img/Photos/Others/sidenav4.jpg'
          mask='strong'
          hidden
          className={classes.root}
        >
          <li>
            <ul className='social'>
              <li>
                <a href='#!'>
                  <MDBIcon fab icon='facebook-f' />
                </a>
              </li>
              <li>
                <a href='#!'>
                  <MDBIcon fab icon='pinterest' />
                </a>
              </li>
              <li>
                <a href='#!'>
                  <MDBIcon fab icon='google-plus-g' />
                </a>
              </li>
              <li>
                <a href='#!'>
                  <MDBIcon fab icon='twitter' />
                </a>
              </li>
            </ul>
          </li>
          <MDBInput
            type='text'
            default='Search'
            style={{
              color: '#fff',
              padding: '0 10px 8px 30px',
              boxSizing: 'border-box'
            }}
          />
          <MDBSideNavNav>
            <MDBSideNavCat
              name='Submit blog'
              id='submit-blog-cat'
              icon='chevron-right'
            >
              <MDBSideNavItem>Submit listing</MDBSideNavItem>
              <MDBSideNavItem>Registration form</MDBSideNavItem>
            </MDBSideNavCat>
            <MDBSideNavCat
              iconRegular
              name='Instruction'
              id='instruction-cat'
              icon='hand-pointer'
            >
              <MDBSideNavItem>For bloggers</MDBSideNavItem>
              <MDBSideNavItem>For authors</MDBSideNavItem>
            </MDBSideNavCat>
            <MDBSideNavCat name='About' id='about-cat' icon='eye'>
              <MDBSideNavItem>Instruction</MDBSideNavItem>
              <MDBSideNavItem>Monthly meetings</MDBSideNavItem>
            </MDBSideNavCat>
            <MDBSideNavCat
              name='Contact me'
              id='contact-me-cat'
              icon='envelope'
            >
              <MDBSideNavItem>FAQ</MDBSideNavItem>
              <MDBSideNavItem>Write a message</MDBSideNavItem>
            </MDBSideNavCat>
          </MDBSideNavNav>
        </MDBSideNav>
        <MDBNavbar
          double
          expand='md'
          fixed='top'
          scrolling
          color='purple-gradient'
          dark
        >
          <MDBNavbarBrand href='/'>
            <strong className='white-text'>
              <img src={logoSM2} className='img-fluid' alt='' />
            </strong>
          </MDBNavbarBrand>
          <MDBNavbarNav left>
            <MDBNavItem>
              <div
                onClick={this.toggleLeftMenu}
                key='sideNavToggleA'
                style={{
                  lineHeight: '32px',
                  marginRight: '1em',
                  verticalAlign: 'middle'
                }}
              >
                <MDBIcon icon='bars' color='white' />
              </div>
            </MDBNavItem>
            {isLoggedIn && (
              <MDBNavItem>
                <MDBNavLink to='#!'>
                  <div className='d-none d-md-inline'>{user.email}</div>
                </MDBNavLink>
              </MDBNavItem>
            )}
          </MDBNavbarNav>
          <MDBNavbarNav right style={specialCaseNavbarStyles}>
            <MDBNavItem
              active={this.props.location.pathname.includes('/about')}
            >
              <MDBNavLink to='about'>
                <MDBIcon icon='envelope' className='d-inline-inline' />{' '}
                <div className='d-none d-md-inline'>Контакты</div>
              </MDBNavLink>
            </MDBNavItem>
            <MDBNavItem>
              <MDBNavLink to='#!'>
                <MDBIcon far icon='comments' className='d-inline-inline' />{' '}
                <div className='d-none d-md-inline'>Поддержка</div>
              </MDBNavLink>
            </MDBNavItem>
            {!isLoggedIn && (
              <MDBNavItem>
                <WaveComponent
                  onClick={this.props.toggleLoginForm}
                  tag='a'
                  className='nav-link'
                >
                  <MDBIcon icon='sign-in-alt' className='d-inline-inline' />{' '}
                  <div className='d-none d-md-inline'>Войти</div>
                </WaveComponent>
              </MDBNavItem>
            )}
            {isLoggedIn && (
              <MDBNavItem>
                <WaveComponent
                  onClick={this.props.logout}
                  tag='a'
                  className='nav-link'
                >
                  <MDBIcon icon='sign-out-alt' className='d-inline-inline' />{' '}
                  <div className='d-none d-md-inline'>Выйти</div>
                </WaveComponent>
              </MDBNavItem>
            )}
          </MDBNavbarNav>
        </MDBNavbar>
        <div style={{ height: 60 }} />
      </div>
    );
  }
}

const mapStateToProps = ({ auth }) => ({
  isLoggedIn: auth.isLoggedIn,
  user: auth.user
});

const mapDispatchToProps = dispatch => ({
  toggleLoginForm: bindActionCreators(toggleLoginForm, dispatch),
  logout: bindActionCreators(logout, dispatch)
});

const styles = {
  root: {
    '& .logo-wrapper': {
      borderBottom: 'none'
    }
  }
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(withRouter(injectSheet(styles)(Navigator)));
