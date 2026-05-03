
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Trash2, Mail, Phone, Calendar, User, MessageSquare } from 'lucide-react';
import { dataStore } from '../utils/dataStore';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

const Title = styled.h1`
  font-size: 1.8rem;
  font-weight: 700;
  color: #2b3674;
`;

const LeadCard = styled.div`
  background: white;
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.02);
  display: flex;
  flex-direction: column;
  gap: 20px;
  border: 1px solid #F4F7FE;
  transition: all 0.2s ease;

  &:hover {
    box-shadow: 0 10px 25px rgba(0,0,0,0.04);
    border-color: #E0E5F2;
  }
`;

const LeadHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;

const LeadMainInfo = styled.div`
  display: flex;
  gap: 15px;
  align-items: center;
`;

const Avatar = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 12px;
  background-color: #4318FF;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  font-weight: 700;
`;

const LeadDetails = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  background-color: #F4F7FE;
  padding: 20px;
  border-radius: 15px;
`;

const DetailItem = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  color: #2b3674;
  font-size: 0.9rem;
  font-weight: 600;

  svg {
    color: #A3AED0;
    width: 18px;
  }
`;

const MessageContent = styled.div`
  color: #2b3674;
  font-size: 0.95rem;
  line-height: 1.6;
  padding: 0 5px;
`;

const DeleteBtn = styled.button`
  color: #A3AED0;
  background: none;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: #FF5B5B;
  }
`;

const Leads = () => {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    const unsubscribe = dataStore.getLeads((data) => setLeads(data));
    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Delete this lead?')) {
      await dataStore.deleteLead(id);
    }
  };

  return (
    <Container>
      <Title>Leads & Inquiries</Title>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {leads.length > 0 ? (
          leads.map((lead) => (
            <LeadCard key={lead.id}>
              <LeadHeader>
                <LeadMainInfo>
                  <Avatar>{lead.name.charAt(0)}</Avatar>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', color: '#2b3674', marginBottom: '4px' }}>{lead.name}</h3>
                    <p style={{ fontSize: '0.85rem', color: '#A3AED0' }}>Inquiry ID: #{lead.id.toString().slice(-6)}</p>
                  </div>
                </LeadMainInfo>
                <DeleteBtn onClick={() => handleDelete(lead.id)}>
                  <Trash2 size={20} />
                </DeleteBtn>
              </LeadHeader>

              <LeadDetails>
                <DetailItem>
                  <Mail size={18} /> {lead.email}
                </DetailItem>
                <DetailItem>
                  <Phone size={18} /> {lead.phone || 'No phone provided'}
                </DetailItem>
                <DetailItem>
                  <Calendar size={18} /> {new Date(lead.date).toLocaleString()}
                </DetailItem>
              </LeadDetails>

              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <MessageSquare size={18} color="#A3AED0" style={{ marginTop: '3px' }} />
                <MessageContent>
                  <p style={{ fontWeight: '700', fontSize: '0.8rem', color: '#A3AED0', textTransform: 'uppercase', marginBottom: '5px' }}>Message</p>
                  {lead.message}
                </MessageContent>
              </div>
            </LeadCard>
          ))
        ) : (
          <div style={{ padding: '100px', textAlign: 'center', background: 'white', borderRadius: '20px', color: '#A3AED0' }}>
            <MessageSquare size={48} style={{ marginBottom: '20px', opacity: 0.5 }} />
            <h3>No leads found yet.</h3>
            <p>New inquiries from the contact form will appear here.</p>
          </div>
        )}
      </div>
    </Container>
  );
};

export default Leads;
