import React from 'react';
import PropTypes from 'prop-types';

import AdminPanel from './components/AdminPanel';

function Page(props) {
  return (
    <React.Fragment>
      <AdminPanel props={props} />
    </React.Fragment>
  );
}

Page.propTypes = {};

export default Page;
