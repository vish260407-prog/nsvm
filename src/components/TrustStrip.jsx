import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const StripContainer = styled.div`
  background-color: var(--color-metallic-dark);
  padding: 40px 5%;
  border-bottom: 2px solid var(--color-metallic);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
`;

const TrustItem = styled(motion.div)`
  color: var(--color-white);

  h3 {
    font-size: 2.5rem;
    color: var(--color-black);
    margin-bottom: 5px;
  }

  p {
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-size: 0.9rem;
  }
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
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const trustData = [
  { id: 1, metric: '35+', text: 'Years Experience' },
  { id: 2, metric: '500+', text: 'Projects Completed' },
  { id: 3, metric: '100%', text: 'Quality Guaranteed' },
  { id: 4, metric: 'ISO', text: '9001 Certified' }
];

const TrustStrip = () => {
  return (
    <StripContainer>
      <Grid
        as={motion.div}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        {trustData.map(item => (
          <TrustItem key={item.id} variants={itemVariants}>
            <h3>{item.metric}</h3>
            <p>{item.text}</p>
          </TrustItem>
        ))}
      </Grid>
    </StripContainer>
  );
};

export default TrustStrip;
