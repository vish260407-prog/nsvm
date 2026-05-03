
import React from 'react';
import styled from 'styled-components';
import { 
  Users, 
  Image as ImageIcon, 
  Briefcase, 
  MessageSquare,
  TrendingUp,
  Clock
} from 'lucide-react';
import { dataStore } from '../utils/dataStore';

const DashboardContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

const PageHeader = styled.div`
  margin-bottom: 10px;
`;

const Title = styled.h1`
  font-size: 1.8rem;
  font-weight: 700;
  color: #ffffff;
`;

const Subtitle = styled.p`
  color: #A3AED0;
  font-size: 1rem;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
`;

const StatCard = styled.div`
  background: #1e293b;
  padding: 25px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  gap: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  border: 1px solid rgba(255, 255, 255, 0.05);
`;

const StatIcon = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.15); /* Brighter */
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;

  svg {
    width: 24px;
    height: 24px;
  }
`;

const StatInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const StatLabel = styled.span`
  color: #A3AED0;
  font-size: 0.85rem;
  font-weight: 600;
`;

const StatValue = styled.span`
  color: #ffffff;
  font-size: 1.5rem;
  font-weight: 700;
`;

const SectionGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 30px;

  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: #1e293b;
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  border: 1px solid rgba(255, 255, 255, 0.05);
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
`;

const CardTitle = styled.h2`
  font-size: 1.2rem;
  font-weight: 700;
  color: #ffffff;
`;

const LeadItem = styled.div`
  display: flex;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  gap: 15px;

  &:last-child {
    border-bottom: none;
  }
`;

const LeadAvatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background-color: rgba(176, 196, 222, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  color: #b0c4de;
`;

const LeadInfo = styled.div`
  flex: 1;
`;

const LeadName = styled.p`
  font-weight: 600;
  color: #ffffff;
  font-size: 0.95rem;
`;

const LeadDate = styled.span`
  color: #A3AED0;
  font-size: 0.8rem;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const StatusTag = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  background-color: #ffffff;
  color: #0f172a;
`;

const Dashboard = () => {
  const galleryCount = dataStore.getGallery().length;
  const servicesCount = dataStore.getServices().length;
  const testimonialsCount = dataStore.getTestimonials().length;
  const leads = dataStore.getLeads();
  const recentLeads = leads.slice(0, 5);

  const stats = [
    { label: 'Total Leads', value: leads.length, icon: <Users /> },
    { label: 'Gallery Items', value: galleryCount, icon: <ImageIcon /> },
    { label: 'Services', value: servicesCount, icon: <Briefcase /> },
    { label: 'Testimonials', value: testimonialsCount, icon: <MessageSquare /> },
  ];

  return (
    <DashboardContainer>
      <PageHeader>
        <Title>Overview Dashboard</Title>
        <Subtitle>Welcome to NSVM Industries Management Panel</Subtitle>
      </PageHeader>

      <StatsGrid>
        {stats.map((stat, index) => (
          <StatCard key={index}>
            <StatIcon>{stat.icon}</StatIcon>
            <StatInfo>
              <StatLabel>{stat.label}</StatLabel>
              <StatValue>{stat.value}</StatValue>
            </StatInfo>
          </StatCard>
        ))}
      </StatsGrid>

      <SectionGrid>
        <Card>
          <CardHeader>
            <CardTitle>Recent Leads</CardTitle>
            <StatusTag>Updated</StatusTag>
          </CardHeader>
          
          {recentLeads.length > 0 ? (
            recentLeads.map((lead) => (
              <LeadItem key={lead.id}>
                <LeadAvatar>{lead.name.charAt(0)}</LeadAvatar>
                <LeadInfo>
                  <LeadName>{lead.name}</LeadName>
                  <LeadDate>
                    <Clock size={12} /> {new Date(lead.date).toLocaleDateString()}
                  </LeadDate>
                </LeadInfo>
                <StatusTag>New Inquiry</StatusTag>
              </LeadItem>
            ))
          ) : (
            <p style={{ textAlign: 'center', color: '#A3AED0', padding: '20px' }}>No recent leads found.</p>
          )}
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Site Health</CardTitle>
          </CardHeader>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>Server Status</span>
              <span style={{ color: '#48BB78', fontWeight: '700', fontSize: '0.9rem' }}>Optimal</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>Form Submissions</span>
              <span style={{ color: '#48BB78', fontWeight: '700', fontSize: '0.9rem' }}>Enabled</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>Database (Local)</span>
              <span style={{ color: '#48BB78', fontWeight: '700', fontSize: '0.9rem' }}>Connected</span>
            </div>
            <div style={{ marginTop: '20px', padding: '15px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
              <p style={{ fontSize: '0.85rem', color: '#ffffff', fontWeight: '700', marginBottom: '5px' }}>
                Quick Tip
              </p>
              <p style={{ fontSize: '0.8rem', color: '#94a3b8', lineHeight: '1.5' }}>
                Keep your gallery updated with latest project photos to build more trust with clients.
              </p>
            </div>
          </div>
        </Card>
      </SectionGrid>
    </DashboardContainer>
  );
};

export default Dashboard;
