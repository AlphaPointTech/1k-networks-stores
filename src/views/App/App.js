import React, { Component } from "react";
import { CssBaseline } from "@material-ui/core";

// - Components
import Header from "../../components/Header";
import Hero from "../../components/Hero";
import Features from "../../components/Features";
import WhyUs from "../../components/WhyUs";
import Presence from "../../components/Presence";
import Testimonials from "../../components/Testimonials";
import Footer from "../../components/Footer";

class App extends Component {
  constructor(props) {
    super(props);
    this.home = React.createRef();
    this.testimonials = React.createRef();
    this.contact = React.createRef();
    this.scrollToContent = this.scrollToContent.bind(this);
  }

  scrollToContent(content) {
    switch (content) {
      case "home":
        this.home.current.scrollIntoView({
          behavior: "smooth"
        });
        break;
      case "testimonials":
        this.testimonials.current.scrollIntoView({
          behavior: "smooth"
        });
        break;
      case "contact":
        this.contact.current.scrollIntoView({
          behavior: "smooth"
        });
        break;
      default:
        console.log("None");
        break;
    }
  }

  render() {
    return (
      <main>
        <CssBaseline />
        <Header goTo={this.scrollToContent} />

        <div className="main">
          <Hero ref={this.home} />
          <Features />
          <WhyUs />
          <Presence />
          <Testimonials ref={this.testimonials} />
          <Footer ref={this.contact} />
        </div>
      </main>
    );
  }
}

export default App;
