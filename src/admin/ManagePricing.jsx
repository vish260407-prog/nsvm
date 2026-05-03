
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Save, RefreshCw, AlertCircle } from 'lucide-react';
import { dataStore } from '../utils/dataStore';

const Container = styled.div`
  padding: 20px;
`;

const Title = styled.h1`
  font-size: 1.8rem;
  color: #ffffff;
  margin-bottom: 30px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: #1e293b;
  padding: 30px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  border: 1px solid rgba(255, 255, 255, 0.05);
`;

const CardTitle = styled.h2`
  font-size: 1.2rem;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  color: #ffffff;
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
`;

const Label = styled.label`
  display: block;
  font-size: 0.9rem;
  font-weight: 600;
  color: #94a3b8;
  margin-bottom: 8px;
`;

const InputRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #111827;
  color: white;
  border-radius: 8px;
  font-family: inherit;

  &:focus { outline: none; border-color: #b0c4de; }
`;

const SaveButton = styled.button`
  background: #ffffff;
  color: #0f172a;
  padding: 15px 30px;
  border-radius: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 30px;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;

  &:hover { background: #f8fafc; transform: translateY(-2px); box-shadow: 0 10px 20px rgba(255,255,255,0.1); }
  &:disabled { opacity: 0.7; cursor: not-allowed; }
`;

const Alert = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-left: 4px solid #b0c4de;
  padding: 15px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.9rem;
  color: #94a3b8;
`;

const ManagePricing = () => {
  const [config, setConfig] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const unsubscribe = dataStore.getPricing((data) => setConfig(data));
    return () => unsubscribe();
  }, []);

  const handleRateChange = (material, field, value) => {
    setConfig({
      ...config,
      materialRates: {
        ...config.materialRates,
        [material]: {
          ...config.materialRates[material],
          [field]: parseFloat(value) || 0
        }
      }
    });
  };

  const handleModifierChange = (type, value) => {
    setConfig({
      ...config,
      typeModifiers: {
        ...config.typeModifiers,
        [type]: parseFloat(value) || 0
      }
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    await dataStore.savePricing(config);
    setIsSaving(false);
    setMessage('Pricing configuration updated successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  if (!config) return <div>Loading...</div>;

  return (
    <Container>
      <Title>AI Quote Pricing Configuration</Title>

      <Alert>
        <AlertCircle size={18} />
        Changes here will immediately update the calculations in the public Quote Generator.
      </Alert>

      <Grid>
        <Card>
          <CardTitle>Material Rates (per Sq. Ft.)</CardTitle>
          {Object.entries(config.materialRates).map(([material, rates]) => (
            <FormGroup key={material}>
              <Label>{material === 'MS' ? 'Mild Steel (MS)' : material === 'SS' ? 'Stainless Steel (SS)' : material}</Label>
              <InputRow>
                <div>
                  <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Min Rate (₹)</div>
                  <Input 
                    type="number" 
                    value={rates.min} 
                    onChange={e => handleRateChange(material, 'min', e.target.value)} 
                  />
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Max Rate (₹)</div>
                  <Input 
                    type="number" 
                    value={rates.max} 
                    onChange={e => handleRateChange(material, 'max', e.target.value)} 
                  />
                </div>
              </InputRow>
            </FormGroup>
          ))}
        </Card>

        <Card>
          <CardTitle>Type Modifiers (Multipliers)</CardTitle>
          <div style={{ fontSize: '0.8rem', color: '#718096', marginBottom: '20px' }}>
            Example: 1.1 means +10% cost. 0.9 means -10% cost.
          </div>
          {Object.entries(config.typeModifiers).map(([type, modifier]) => (
            <FormGroup key={type}>
              <Label>{type}</Label>
              <Input 
                type="number" 
                step="0.1" 
                value={modifier} 
                onChange={e => handleModifierChange(type, e.target.value)} 
              />
            </FormGroup>
          ))}
        </Card>
      </Grid>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <SaveButton onClick={handleSave} disabled={isSaving}>
          {isSaving ? <RefreshCw className="spin" size={20} /> : <Save size={20} />}
          {isSaving ? 'Saving...' : 'Update Global Rates'}
        </SaveButton>
        {message && <span style={{ color: '#48bb78', fontWeight: '600' }}>{message}</span>}
      </div>

      <style>{`
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </Container>
  );
};

export default ManagePricing;
