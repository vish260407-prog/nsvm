
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator as CalcIcon, Ruler, Layers, ArrowRight, Info } from 'lucide-react';
import { dataStore } from '../utils/dataStore';

const CalcSection = styled.section`
  padding: 100px 5%;
  background-color: var(--color-black);
  position: relative;
  overflow: hidden;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: center;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const InfoContent = styled.div`
  h2 {
    font-size: 3rem;
    margin-bottom: 20px;
    span { color: var(--color-metallic); }
  }
  p {
    color: var(--color-light-grey);
    font-size: 1.1rem;
    line-height: 1.6;
    margin-bottom: 30px;
  }
`;

const CalcCard = styled(motion.div)`
  background: rgba(30, 30, 30, 0.6);
  backdrop-filter: blur(12px);
  padding: 40px;
  border-radius: 24px;
  border: 1px solid rgba(176, 196, 222, 0.1);
  box-shadow: 0 20px 50px rgba(0,0,0,0.3);
`;

const FormGroup = styled.div`
  margin-bottom: 25px;
`;

const Label = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--color-white);
  font-weight: 600;
  margin-bottom: 12px;
  font-size: 0.95rem;

  svg { color: var(--color-metallic); width: 18px; }
`;

const Select = styled.select`
  width: 100%;
  padding: 15px;
  background: rgba(15, 15, 15, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  color: white;
  font-family: inherit;
  font-size: 1rem;
  appearance: none;

  &:focus { outline: none; border-color: var(--color-metallic); }
`;

const InputGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
`;

const Input = styled.input`
  width: 100%;
  padding: 15px;
  background: rgba(15, 15, 15, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  color: white;
  font-family: inherit;
  font-size: 1rem;

  &:focus { outline: none; border-color: var(--color-metallic); }
`;

const ResultCard = styled(motion.div)`
  margin-top: 30px;
  padding: 25px;
  background: linear-gradient(135deg, rgba(176, 196, 222, 0.1) 0%, rgba(176, 196, 222, 0.05) 100%);
  border-radius: 16px;
  border-left: 4px solid var(--color-metallic);
`;

const PriceRange = styled.div`
  font-size: 2rem;
  font-weight: 800;
  color: var(--color-white);
  margin-top: 5px;
  
  span { font-size: 1rem; color: var(--color-light-grey); font-weight: 400; }
`;

const QuoteButton = styled(motion.a)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  padding: 18px;
  background-color: var(--color-white);
  color: var(--color-black);
  text-decoration: none;
  font-weight: 700;
  border-radius: 12px;
  margin-top: 25px;
  transition: all 0.3s ease;

  &:hover { background-color: var(--color-metallic); }
`;

const Calculator = () => {
  const [pricing, setPricing] = useState(null);
  const [projectType, setProjectType] = useState('Sliding Gate');
  const [material, setMaterial] = useState('MS');
  const [width, setWidth] = useState(10);
  const [height, setHeight] = useState(6);
  const [estimatedPrice, setEstimatedPrice] = useState({ min: 0, max: 0 });

  useEffect(() => {
    setPricing(dataStore.getPricing());
  }, []);

  useEffect(() => {
    if (!pricing) return;

    const area = parseFloat(width) * parseFloat(height);
    if (isNaN(area) || area <= 0) {
        setEstimatedPrice({ min: 0, max: 0 });
        return;
    }

    const rates = pricing.materialRates[material];
    const modifier = pricing.typeModifiers[projectType] || 1;

    const min = Math.round(area * rates.min * modifier);
    const max = Math.round(area * rates.max * modifier);

    setEstimatedPrice({ min, max });
  }, [projectType, material, width, height, pricing]);

  if (!pricing) return null;

  return (
    <CalcSection id="calculator">
      <Container>
        <InfoContent>
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            AI <span>Quote Generator</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Experience our intelligent pricing system. Simply select your preferences and dimensions to receive an instant, accurate cost range based on real-time market rates.
          </motion.p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--color-metallic)' }}>AI</div>
              <div style={{ fontSize: '0.8rem', color: '#A3AED0' }}>Powered</div>
            </div>
            <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)' }} />
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--color-metallic)' }}>Live</div>
              <div style={{ fontSize: '0.8rem', color: '#A3AED0' }}>Market Rates</div>
            </div>
          </div>
        </InfoContent>

        <CalcCard
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <FormGroup>
            <Label><CalcIcon /> Project Type</Label>
            <Select value={projectType} onChange={e => setProjectType(e.target.value)}>
              {Object.keys(pricing.typeModifiers).map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </Select>
          </FormGroup>

          <FormGroup>
            <Label><Layers /> Material</Label>
            <Select value={material} onChange={e => setMaterial(e.target.value)}>
              <option value="MS">Mild Steel (MS)</option>
              <option value="SS">Stainless Steel (SS)</option>
            </Select>
          </FormGroup>

          <InputGrid>
            <FormGroup>
              <Label><Ruler /> Width (ft)</Label>
              <Input type="number" value={width} onChange={e => setWidth(e.target.value)} min="1" />
            </FormGroup>
            <FormGroup>
              <Label><Ruler /> Height (ft)</Label>
              <Input type="number" value={height} onChange={e => setHeight(e.target.value)} min="1" />
            </FormGroup>
          </InputGrid>

          <AnimatePresence mode="wait">
            {estimatedPrice.min > 0 && (
              <ResultCard
                key={`${estimatedPrice.min}-${estimatedPrice.max}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <div style={{ color: 'var(--color-metallic)', fontSize: '0.9rem', fontWeight: '700', textTransform: 'uppercase' }}>
                  AI Generated Estimate
                </div>
                <PriceRange>
                  ₹{estimatedPrice.min.toLocaleString()} - ₹{estimatedPrice.max.toLocaleString()}
                  <br />
                  <span style={{ fontSize: '0.85rem', display: 'block', marginTop: '10px', color: '#b0c4de', opacity: 0.8 }}>
                    *Final price varies based on specific design complexity and total square footage.
                  </span>
                </PriceRange>
              </ResultCard>
            )}
          </AnimatePresence>

          <QuoteButton href="#contact">
            Confirm This Quote <ArrowRight size={18} />
          </QuoteButton>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '15px', color: '#718096', fontSize: '0.8rem' }}>
            <Info size={14} />
            Final pricing may vary after site inspection.
          </div>
        </CalcCard>
      </Container>
    </CalcSection>
  );
};

export default Calculator;
