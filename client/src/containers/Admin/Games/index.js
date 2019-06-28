import React from 'react';
import { Switch, Route } from 'react-router-dom';
import List from './List';
import Edit from './Edit';

export default function Games({ match }) {
  return (
    <Switch>
      <Route path={`${match.path}/`} component={List} />
      <Route path={`${match.path}/create`} component={Edit} />
      <Route path={`${match.path}/create/:code`} component={Edit} /> */}
    </Switch>
  );
}
