import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import { dataStore } from '../utils/dataStore';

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
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  max-width: 1000px;
  margin: 0 auto;
`;

const Card = styled(motion.div)`
  background-color: var(--color-grey);
  padding: 40px 30px;
  border-radius: 8px;
  position: relative;
  transition: var(--transition-smooth);

  &::before {
    content: '"';
    position: absolute;
    top: 20px;
    right: 30px;
    font-size: 5rem;
    color: var(--color-dark-grey);
    font-family: serif;
    line-height: 1;
  }

  &:hover {
    transform: translateY(-5px) !important;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  }
`;

const Rating = styled.div`
  color: #FFD700;
  margin-bottom: 20px;
  display: flex;
  gap: 5px;
`;

const ReviewText = styled.p`
  color: var(--color-light-grey);
  font-style: italic;
  margin-bottom: 30px;
  line-height: 1.6;
  position: relative;
  z-index: 1;
`;

const ClientInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`;

const Avatar = styled.div`
  width: 50px;
  height: 50px;
  background-color: var(--color-metallic);
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: bold;
  color: var(--color-black);
  font-size: 1.2rem;
`;

const ClientName = styled.h4`
  color: var(--color-white);
  font-size: 1.1rem;
`;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const unsubscribe = dataStore.getTestimonials((data) => setTestimonials(data));
    return () => unsubscribe();
  }, []);
  return (
    <Section>
      <SectionHeader
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        <Title>Client Testimonials</Title>
      </SectionHeader>
      <Grid
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {testimonials.map((t) => (
          <Card key={t.id} variants={itemVariants}>
            <Rating>
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </Rating>
            <ReviewText>"{t.review}"</ReviewText>
            <ClientInfo>
              <Avatar>{t.initial || t.name.charAt(0)}</Avatar>
              <ClientName>{t.name}</ClientName>
            </ClientInfo>
          </Card>
        ))}
      </Grid>
    </Section>
  );
};

export default Testimonials;
