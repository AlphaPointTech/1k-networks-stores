import React from "react";
import styled from "styled-components";
import Slider from "react-animated-slider";
import "react-animated-slider/build/horizontal.css";

import { Container } from "@material-ui/core";

import colors from "../../configs/colors";
import TestimonialsContent from "../../assets/content/TestimonialsContent";

const Testimonials = React.forwardRef((props, ref) => {
  return (
    <Holder ref={ref} className="testimonials">
      <Container>
        <div>
          <Heading>Testimonials</Heading>
          <Divider />
        </div>

        <Slider autoplay={5000} infinite={true}>
          {(() => {
            return TestimonialsContent.map((data, index) => {
              return (
                <Content key={index}>
                  <Left>
                    <StyledImage src={data.image} />
                  </Left>

                  <Right>
                    {(() => {
                      return data.testimonial.map((test, i) => (
                        <p key={i}>{test}</p>
                      ));
                    })()}

                    <div>
                      <StyledHeading>{data.name}</StyledHeading>
                      <StyledAddress>{data.address}</StyledAddress>
                    </div>
                  </Right>
                </Content>
              );
            });
          })()}
        </Slider>
      </Container>
    </Holder>
  );
});

export default Testimonials;

const Holder = styled.div`
  background-color: #f8f8f8;
  padding-top: 30px;
  padding-bottom: 0px;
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

const StyledImage = styled.img`
  width: 100%;
  height: auto;
`;

const StyledHeading = styled.h4`
  line-height: 1;
  margin: 10px 0;
  margin-top: 40px;
`;

const StyledAddress = styled.p`
  line-height: 1;
  margin: 0;
`;

const Content = styled.div`
  width: 80%;
  margin-left: 10%;
  margin-top: 100px;
  display: flex;
  justify-content: flex-start;
  flex-direction: row;

  @media (max-width: 768px) {
    flex-direction: column;

    img {
      height: 100px;
      width: auto;
    }
  }
`;

const Left = styled.div`
  float: left;
  margin-right: 100px;
`;

const Right = styled.div`
  float: left;
`;
