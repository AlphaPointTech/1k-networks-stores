import React from "react";
import styled from "styled-components";

import { Container, Grid } from "@material-ui/core";
import colors from "../../configs/colors";

// - Images
// import WhyUsKiryana from "../../assets/images/WhyUs-Kiryana";
import WhyUsConsumer from "../../assets/images/WhyUsConsumer.png";
import WhyUsKiryana from "../../assets/images/WhyUsKiryana.png";

const WhyUs = () => {
  return (
    <Holder>
      <Container>
        <Heading>Why Us?</Heading>
        <Divider />
      </Container>

      <Grid container spacing={6}>
        <Grid item xs={12} md={6}>
          <StyledWhyUsConsumer src={WhyUsConsumer} />
        </Grid>

        <Grid item xs={12} md={6}>
          <StyledWhyUsKiryana src={WhyUsKiryana} />
        </Grid>
      </Grid>
    </Holder>
  );
};

export default WhyUs;

const Holder = styled.div`
  background-color: #f8f8f8;
  padding: 60px 0;
`;

const Heading = styled.h3`
  font-size: 30px;
  line-height: 1px;
`;

const Divider = styled.div`
  background-color: ${colors.secondary};
  height: 5px;
  width: 60px;
  display: block;
`;

const StyledWhyUsConsumer = styled.img`
  width: 100% !important;
`;

const StyledWhyUsKiryana = styled.img`
  width: 100% !important;
`;
