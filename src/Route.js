import React, { Component } from "react";
import { BrowserRouter as Router, Redirect, Route } from "react-router-dom";
import { ThemeProvider as MuiThemeProvider } from "@material-ui/core/styles";

// - Components
import App from "./views/App";
import Privacy from "./views/Privacy";
import Terms from "./views/Terms";

// - Base Theme
import theme from "./configs/theme";

// - Context
import ConfigContext from "./context/ConfigContext";

class AppRoute extends Component {
  state = {
    isUserLoggedIn: true,
  };

  render() {
    const { isUserLoggedIn } = this.state;

    return (
      <MuiThemeProvider theme={theme}>
        <ConfigContext.Provider
          value={{
            isUserLoggedIn,
          }}
        >
          <Router>
            <Route exact path="/" component={App} />
            <Route exact path="/privacy-policy" component={Privacy} />
            <Route exact path="/terms-of-use" component={Terms} />
            {/* <Route exact path="*" component={App} /> */}
          </Router>
        </ConfigContext.Provider>
      </MuiThemeProvider>
    );
  }
}

export default AppRoute;
