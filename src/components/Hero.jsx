import React from 'react';
import styled from 'styled-components';
import heroBg from '../assets/shed-bg.png';

const HeroSection = styled.section`
  height: 100vh;
  width: 100%;
  background: linear-gradient(
      to bottom,
      rgba(15, 15, 15, 0.7),
      rgba(15, 15, 15, 0.9)
    ),
    url(${heroBg}) center/cover no-repeat;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 0 5%;
  position: relative;
`;

const Title = styled.h1`
  font-size: 4rem;
  margin-bottom: 20px;
  line-height: 1.2;
  
  span {
    color: var(--color-metallic);
  }

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.5rem;
  color: var(--color-light-grey);
  margin-bottom: 40px;
  max-width: 800px;
  font-weight: 300;

  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
    width: 100%;
    max-width: 300px;
  }
`;

const PrimaryButton = styled.a`
  background-color: var(--color-white);
  color: var(--color-black);
  padding: 15px 30px;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 4px;
  transition: var(--transition-smooth);
  display: inline-block;

  &:hover {
    background-color: var(--color-metallic);
    transform: translateY(-2px);
  }
`;

const SecondaryButton = styled.a`
  background-color: transparent;
  color: var(--color-white);
  padding: 15px 30px;
  font-size: 1.1rem;
  font-weight: 600;
  border: 2px solid var(--color-metallic);
  border-radius: 4px;
  transition: var(--transition-smooth);
  display: inline-block;

  &:hover {
    background-color: rgba(176, 196, 222, 0.1);
    transform: translateY(-2px);
  }
`;

const Hero = () => {
  return (
    <HeroSection id="home">
      <Title>Expert Metal Fabrication <br /><span>in Coimbatore</span></Title>
      <Subtitle>Custom gates, industrial sheds, and premium steel work built for durability and style.</Subtitle>
      <ButtonContainer>
        <PrimaryButton href="#contact">Get Free Quote</PrimaryButton>
        <SecondaryButton href="#gallery">View Our Work</SecondaryButton>
      </ButtonContainer>
    </HeroSection>
  );
};

export default Hero;
