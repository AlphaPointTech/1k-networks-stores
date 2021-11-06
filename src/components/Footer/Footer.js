import React from "react";
import styled from "styled-components";

import { Container, Grid } from "@material-ui/core";

import colors from "../../configs/colors";
import FooterContent from "../../assets/content/FooterContent";

const Footer = React.forwardRef((props, ref) => {
  return (
    <Holder ref={ref} className="contact">
      <Container>
        <Grid container justify={"space-between"}>
          <Grid item xs={12} md={3}>
            <Heading>About Us</Heading>
            <p>{FooterContent.about}</p>
          </Grid>

          <Grid item xs={12} md={3}>
            <Heading>Contact Us</Heading>
            <p>{FooterContent.address}</p>
            <Href
              href={`mailto:${FooterContent.email}`}
              title="Send email to Niyotail"
              isLight
            >
              {FooterContent.email}
            </Href>
          </Grid>

          <Grid item xs={12} md={2}>
            <Heading>Quick Links</Heading>
            <StyledList>
              {(() => {
                return FooterContent.links.map((link, index) => {
                  return (
                    <li key={index}>
                      <Href href={link.goTo}>{link.text}</Href>
                    </li>
                  );
                });
              })()}
            </StyledList>
          </Grid>
        </Grid>

        <Copyright>{FooterContent.copyright}</Copyright>
      </Container>
    </Holder>
  );
});

export default Footer;

const Holder = styled.div`
  padding-top: 50px;
  paddin-bottom: 50px;
  width: 80%;
  margin: 0 auto;
`;

const Heading = styled.h3`
  font-size: 18px;
  font-family: "Oxygen", sans-serif;
  font-weight: 700;
`;

const Copyright = styled.div`
  text-align: center;
  margin: 50px 0;
  font-size: 16px;
  color: ${colors.grey};
`;

const Href = styled.a`
  text-decoration: none;
  color: ${colors.primary};
  font-weight: ${props => (props.isLight ? 400 : 700)};
`;

const StyledList = styled.ul`
  list-style: none;
  padding-left: 0;

  li {
    margin-bottom: 10px;
  }
`;
