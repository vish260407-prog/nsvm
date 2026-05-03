import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiAward, FiClock, FiDollarSign, FiSettings } from 'react-icons/fi';

const Section = styled.section`
  padding: 100px 5%;
  background-color: var(--color-black);

  @media (max-width: 768px) {
    padding: 60px 5%;
  }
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

const Grid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
`;

const FeatureCard = styled(motion.div)`
  text-align: center;
  padding: 30px 20px;
  background-color: var(--color-grey);
  border-radius: 8px;
  transition: var(--transition-smooth);

  &:hover {
    transform: translateY(-5px) !important;
    background-color: var(--color-metallic-dark);
    color: var(--color-white);
  }

  svg {
    font-size: 3rem;
    color: var(--color-metallic);
    margin-bottom: 20px;
    transition: var(--transition-smooth);
  }

  &:hover svg {
    color: var(--color-white);
  }
`;

const FeatureTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
`;

const features = [
  { id: 1, title: 'High-Quality Materials', icon: <FiAward /> },
  { id: 2, title: 'Skilled Workers', icon: <FiCheckCircle /> },
  { id: 3, title: 'On-Time Delivery', icon: <FiClock /> },
  { id: 4, title: 'Affordable Pricing', icon: <FiDollarSign /> },
  { id: 5, title: 'Custom Solutions', icon: <FiSettings /> },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" }
  }
};

const WhyChooseUs = () => {
  return (
    <Section>
      <SectionHeader
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        <Title>Why Choose Us</Title>
      </SectionHeader>
      <Grid
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {features.map((feature) => (
          <FeatureCard key={feature.id} variants={itemVariants}>
            {feature.icon}
            <FeatureTitle>{feature.title}</FeatureTitle>
          </FeatureCard>
        ))}
      </Grid>
    </Section>
  );
};

export default WhyChooseUs;
