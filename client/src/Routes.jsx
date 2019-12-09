import React, { Suspense, lazy } from "react";
import { Route, Switch } from "react-router-dom";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import PrivateRoute from "./components/PrivateRoute";

const Home = lazy(() => import("./containers/Home"));
const About = lazy(() => import("./containers/About"));
const Admin = lazy(() => import("./containers/Admin"));
const Profile = lazy(() => import("./containers/Profile"));
const Contacts = lazy(() => import("./containers/Contacts"));

function Routes(auth) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Switch>
        <Route exact path="/" component={Home} />
        <Route exact path="/playground" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/admin" component={Admin} />
        <Route path="/profile" component={Profile} />
        <Route path="/contacts" component={Contacts} />
        {/* <PrivateRoute
          user={auth.user}
          path="/admin"
          component={() => <Admin />}
        /> */}
      </Switch>
    </Suspense>
  );
}

const mapStateToProps = ({ auth }) => ({
  user: auth.user.nick
});

const mapDispatchToProps = dispatch => ({});

export default connect(mapStateToProps, mapDispatchToProps)(Routes);
