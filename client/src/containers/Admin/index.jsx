import React, { Component } from 'react';
import ControlPanel from './ControlPanel';
import './styles.css';

export class Admin extends Component {
  render() {
    return (
      <React.Fragment>
        <ControlPanel />
      </React.Fragment>
    );
  }
}

export default Admin;
