import React from "react";
import styled from "styled-components";

import colors from "../../configs/colors";

import HeroContent from "../../assets/content/HeroContent";

// import Phone from "../../assets/images/Phone";
import heroImage from "../../assets/images/hero.png";

const Hero = React.forwardRef((props, ref) => {
  return (
    <Holder bgImage={heroImage} ref={ref} className="home">
      <Overlay>
        <Content>
          {/* <Heading>{HeroContent.heading}</Heading> */}
          <Title>{HeroContent.title}</Title>
          <Description>{HeroContent.description}</Description>
        </Content>
      </Overlay>

      {/* <Contact>
        <Phone />
        &nbsp; &nbsp;
        {HeroContent.contact}
      </Contact> */}
    </Holder>
  );
});

export default Hero;

const Holder = styled.div`
  background-color: #fff;
  height: 500px;
  background-size: cover;
  background-repeat: no-repeat;
  position: relative;
  background-image: url(${props => props.bgImage});
`;

const Overlay = styled.div`
  background-color: rgba(0, 0, 0, 0.5);
  position: absolute;
  width: 100%;
  height: 100%;
  padding-top: 100px;
`;

// const Heading = styled.h1`
//   font-size: 50px;
//   font-weight: bold;
//   font-family: "Montserrat", sans-serif;
//   border-left: 5px solid ${colors.secondary};
//   padding-left: 30px;
//   color: ${colors.white};
//   text-transform: uppercase;
// `;

const Content = styled.div`
  padding: 100px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;

const Title = styled.p`
  color: ${colors.secondary};
  font-size: 28px;
  font-weight: 700;
  margin-left: 45px;

  @media (max-width: 768px) {
    font-size: 20px;
    margin-left: 10px;
  }
`;

const Description = styled.p`
  font-size: 22px;
  margin-left: 45px;
  color: ${colors.white};

  @media (max-width: 768px) {
    font-size: 20px;
    margin-left: 10px;
  }
`;

// const Contact = styled.div`
//   background-color: #fff;
//   border-radius: 50px;
//   padding: 10px;
//   position: absolute;
//   bottom: -25px;
//   top: auto;
//   left: 0;
//   right: 0;
//   width: 300px;
//   margin: auto;
//   font-size: 24px;
//   display: flex;
//   align-items: center;
//   justify-content: flex-start;
//   box-shadow: 0 19px 38px rgba(0, 0, 0, 0.1), 0 15px 12px rgba(0, 0, 0, 0.1);
// `;
