import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { FaToriiGate, FaIndustry, FaStairs, FaHammer, FaCubes } from 'react-icons/fa6';
import { dataStore } from '../utils/dataStore';

const float1 = keyframes`
  0% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(50px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 40px) scale(0.9); }
  100% { transform: translate(0, 0) scale(1); }
`;

const float2 = keyframes`
  0% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(-40px, 40px) scale(1.2); }
  66% { transform: translate(30px, -30px) scale(0.8); }
  100% { transform: translate(0, 0) scale(1); }
`;

const pulse = keyframes`
  0% { opacity: 0.3; }
  50% { opacity: 0.6; }
  100% { opacity: 0.3; }
`;

const ServicesSection = styled.section`
  padding: 100px 5%;
  background-color: var(--color-black);
  position: relative;
  overflow: hidden;
  z-index: 1;

  @media (max-width: 768px) {
    padding: 60px 5%;
  }
`;

const AnimatedBlob1 = styled.div`
  position: absolute;
  top: -10%;
  left: -5%;
  width: 50vw;
  height: 50vw;
  max-width: 600px;
  max-height: 600px;
  background: radial-gradient(circle, rgba(176, 196, 222, 0.08) 0%, rgba(15, 15, 15, 0) 70%);
  border-radius: 50%;
  animation: ${float1} 15s infinite ease-in-out, ${pulse} 8s infinite ease-in-out;
  z-index: -1;
  pointer-events: none;
`;

const AnimatedBlob2 = styled.div`
  position: absolute;
  bottom: -15%;
  right: -5%;
  width: 60vw;
  height: 60vw;
  max-width: 700px;
  max-height: 700px;
  background: radial-gradient(circle, rgba(119, 136, 153, 0.06) 0%, rgba(15, 15, 15, 0) 70%);
  border-radius: 50%;
  animation: ${float2} 20s infinite ease-in-out;
  z-index: -1;
  pointer-events: none;
`;

const AnimatedBlob3 = styled.div`
  position: absolute;
  top: 40%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 40vw;
  height: 40vw;
  max-width: 500px;
  max-height: 500px;
  background: radial-gradient(circle, rgba(192, 192, 192, 0.04) 0%, rgba(15, 15, 15, 0) 60%);
  border-radius: 50%;
  animation: ${float1} 18s infinite ease-in-out reverse;
  z-index: -1;
  pointer-events: none;
`;

const GridLines = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 60px 60px;
  z-index: -1;
  pointer-events: none;
  opacity: 0.6;
`;

const SectionHeader = styled(motion.div)`
  text-align: center;
  margin-bottom: 60px;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 15px;
  position: relative;
  display: inline-block;

  @media (max-width: 768px) {
    font-size: 2rem;
  }

  &::after {
    content: '';
    position: absolute;
    width: 60px;
    height: 3px;
    background-color: var(--color-metallic);
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
  }
`;

const Subtitle = styled.p`
  color: var(--color-light-grey);
  font-size: 1.1rem;
  margin-top: 20px;
`;

const CardsContainer = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
`;

const Card = styled(motion.div)`
  background: rgba(30, 30, 30, 0.6);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  padding: 40px 30px;
  border-radius: 12px;
  text-align: center;
  transition: var(--transition-smooth);
  border: 1px solid rgba(255, 255, 255, 0.05);
  cursor: pointer;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 50%;
    height: 100%;
    background: linear-gradient(
      to right,
      transparent,
      rgba(255, 255, 255, 0.05),
      transparent
    );
    transform: skewX(-20deg);
    transition: 0.6s ease-in-out;
  }

  &:hover {
    transform: translateY(-10px) !important;
    border-color: rgba(176, 196, 222, 0.3);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.6), 0 0 20px rgba(176, 196, 222, 0.1);
    background: rgba(40, 40, 40, 0.7);
  }

  &:hover::before {
    left: 150%;
  }

  svg {
    font-size: 3rem;
    color: var(--color-metallic);
    margin-bottom: 20px;
    transition: var(--transition-smooth);
  }

  &:hover svg {
    color: var(--color-white);
    transform: scale(1.1);
  }
`;

const CardTitle = styled.h3`
  font-size: 1.4rem;
  margin-bottom: 15px;
`;

const CardDescription = styled.p`
  color: var(--color-light-grey);
  font-size: 0.95rem;
  line-height: 1.6;
`;

const iconMap = {
  FaToriiGate: <FaToriiGate />,
  FaIndustry: <FaIndustry />,
  FaStairs: <FaStairs />,
  FaHammer: <FaHammer />,
  FaCubes: <FaCubes />
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const Services = () => {
  const [servicesData, setServicesData] = useState(() => dataStore.getServices());

  return (
    <ServicesSection id="services">
      <AnimatedBlob1 />
      <AnimatedBlob2 />
      <AnimatedBlob3 />
      <GridLines />
      <SectionHeader
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        <Title>Our Services</Title>
        <Subtitle>Comprehensive fabrication solutions for industrial and residential needs</Subtitle>
      </SectionHeader>
      <CardsContainer
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {servicesData.map((service, index) => (
          <Card key={index} variants={itemVariants}>
            {iconMap[service.icon] || <FaCubes />}
            <CardTitle>{service.title}</CardTitle>
            <CardDescription>{service.description}</CardDescription>
          </Card>
        ))}
      </CardsContainer>
    </ServicesSection>
  );
};

export default Services;
