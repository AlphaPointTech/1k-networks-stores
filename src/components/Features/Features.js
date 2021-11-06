import React from "react";
import styled from "styled-components";

import { Container, Grid } from "@material-ui/core";

import colors from "../../configs/colors";

import FeaturesContent from "../../assets/content/FeaturesContent";

const Feature = () => {
  return (
    <StyledContainer>
      <Holder>
        <Heading>Features</Heading>
        <Divider />
      </Holder>

      <Grid container spacing={10}>
        {(() => {
          return FeaturesContent.map((feature, index) => {
            return (
              <StyledGrid item xs={12} sm={6} md={4} key={index}>
                <ImageHolder>{feature.icon}</ImageHolder>
                <SubHeading>{feature.title}</SubHeading>
                <Text>{feature.description}</Text>
              </StyledGrid>
            );
          });
        })()}
      </Grid>
    </StyledContainer>
  );
};

export default Feature;

const StyledContainer = styled(Container)`
  padding-top: 100px !important;
  padding-bottom: 100px !important;
  padding-left: 20px !important;
  padding-right: 20px !important;
`;

const Holder = styled.div`
  margin-bottom: 50px;
`;

const Heading = styled.h3`
  width: auto;
  font-size: 30px;
  line-height: 0;
`;

const StyledGrid = styled(Grid)`
  text-align: center;
`;

const ImageHolder = styled.div`
  width: 150px;
  height: 150px;
  border: 1px solid #eee;
  display: block;
  margin: 0 auto;
  border-radius: 50%;
  box-shadow: 0 19px 38px rgba(0, 0, 0, 0.1), 0 15px 12px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const SubHeading = styled.h3`
  font-size: 20px;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 5px;
  margin-top: 30px;
`;

const Text = styled.p`
  font-size: 16px;
`;

const Divider = styled.div`
  background-color: ${colors.secondary};
  height: 5px;
  width: 60px;
  display: block;
`;
