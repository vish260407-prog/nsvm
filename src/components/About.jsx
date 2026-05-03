import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import shedBg from '../assets/shed-bg.png';

const AboutSection = styled.section`
  padding: 100px 5%;
  background-color: var(--color-dark-grey);

  @media (max-width: 768px) {
    padding: 60px 5%;
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 60px;

  @media (max-width: 968px) {
    flex-direction: column;
    gap: 30px;
  }
`;

const ImageContainer = styled(motion.div)`
  flex: 1;
  position: relative;

  img {
    border-radius: 8px;
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.5);
  }

  &::before {
    content: '';
    position: absolute;
    top: -20px;
    left: -20px;
    width: 100%;
    height: 100%;
    border: 3px solid var(--color-metallic);
    border-radius: 8px;
    z-index: -1;
  }
`;

const ContentContainer = styled(motion.div)`
  flex: 1;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 25px;
  color: var(--color-white);
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }

  span {
    color: var(--color-metallic);
  }
`;

const Description = styled.p`
  color: var(--color-light-grey);
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 20px;
`;

const StatsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  margin-top: 40px;

  @media (max-width: 768px) {
    gap: 20px;
  }
`;

const Stat = styled.div`
  h4 {
    font-size: 2.5rem;
    color: var(--color-metallic);
    margin-bottom: 5px;
  }
  
  p {
    color: var(--color-light-grey);
    font-weight: 500;
  }
`;

const About = () => {
  return (
    <AboutSection id="about">
      <Container>
        <ImageContainer
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <img src={shedBg} alt="Our Workshop" />
        </ImageContainer>
        <ContentContainer
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <Title>About <span>NSVM Industries</span></Title>
          <Description>
            At NSVM Industries, we pride ourselves on delivering premium quality fabrication services.
            Based in Coimbatore, our state-of-the-art workshop and highly skilled team ensure that every
            project—whether it's a simple steel gate or a complex industrial shed—is executed with
            unmatched precision and durability.
          </Description>
          <Description>
            With over 35 years of experience, we focus on trust, experience, and top-tier workmanship.
            We build solutions that are not just structurally sound, but also aesthetically superior.
          </Description>
          <StatsContainer>
            <Stat>
              <h4>35+</h4>
              <p>Years Experience</p>
            </Stat>
            <Stat>
              <h4>500+</h4>
              <p>Projects Completed</p>
            </Stat>
          </StatsContainer>
        </ContentContainer>
      </Container>
    </AboutSection>
  );
};

export default About;
