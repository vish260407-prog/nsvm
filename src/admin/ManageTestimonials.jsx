
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Plus, Trash2, Quote, Star } from 'lucide-react';
import { dataStore } from '../utils/dataStore';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Title = styled.h1`
  font-size: 1.8rem;
  font-weight: 700;
  color: #2b3674;
`;

const AddButton = styled.button`
  background-color: #4318FF;
  color: white;
  padding: 12px 24px;
  border-radius: 12px;
  border: none;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;

  &:hover {
    background-color: #3311DB;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 25px;
`;

const TestimonialCard = styled.div`
  background: white;
  padding: 30px;
  border-radius: 20px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.02);
  position: relative;
  display: flex;
  flex-direction: column;
`;

const QuoteIcon = styled.div`
  position: absolute;
  top: 20px;
  right: 25px;
  color: #F4F7FE;
`;

const ClientName = styled.h3`
  font-size: 1.1rem;
  font-weight: 700;
  color: #2b3674;
  margin-bottom: 5px;
`;

const Review = styled.p`
  color: #A3AED0;
  font-size: 0.95rem;
  line-height: 1.6;
  font-style: italic;
  margin: 15px 0;
  flex: 1;
`;

const Rating = styled.div`
  display: flex;
  gap: 3px;
  color: #FFB800;
  margin-bottom: 20px;
`;

const DeleteBtn = styled.button`
  align-self: flex-end;
  color: #FF5B5B;
  background: none;
  border: none;
  cursor: pointer;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;

  &:hover {
    color: #E03131;
  }
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: ${({ $isOpen }) => ($isOpen ? 'flex' : 'none')};
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  width: 100%;
  max-width: 500px;
  border-radius: 20px;
  padding: 40px;
`;

const ManageTestimonials = () => {
  const [items, setItems] = useState([]);
  const [isModalOpen, setModalOpen] = useState(false);
  const [newT, setNewT] = useState({ name: '', review: '' });

  useEffect(() => {
    setItems(dataStore.getTestimonials());
  }, []);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newT.name || !newT.review) return;
    const added = dataStore.addTestimonial(newT);
    setItems([...items, added]);
    setModalOpen(false);
    setNewT({ name: '', review: '' });
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this testimonial?')) {
      dataStore.deleteTestimonial(id);
      setItems(items.filter(i => i.id !== id));
    }
  };

  return (
    <Container>
      <Header>
        <Title>Client Testimonials</Title>
        <AddButton onClick={() => setModalOpen(true)}>
          <Plus size={20} /> Add Testimonial
        </AddButton>
      </Header>

      <Grid>
        {items.map((t) => (
          <TestimonialCard key={t.id}>
            <QuoteIcon><Quote size={40} /></QuoteIcon>
            <Rating>
              {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="#FFB800" />)}
            </Rating>
            <ClientName>{t.name}</ClientName>
            <Review>"{t.review}"</Review>
            <DeleteBtn onClick={() => handleDelete(t.id)}>
              <Trash2 size={16} /> Remove
            </DeleteBtn>
          </TestimonialCard>
        ))}
      </Grid>

      <Modal $isOpen={isModalOpen}>
        <ModalContent>
          <h2 style={{ marginBottom: '30px', color: '#2b3674' }}>Add Testimonial</h2>
          <form onSubmit={handleAdd}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>Client Name</label>
              <input 
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #E0E5F2' }}
                value={newT.name}
                onChange={e => setNewT({...newT, name: e.target.value})}
                required
              />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>Review</label>
              <textarea 
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #E0E5F2', minHeight: '120px' }}
                value={newT.review}
                onChange={e => setNewT({...newT, review: e.target.value})}
                required
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px' }}>
              <button type="button" onClick={() => setModalOpen(false)} style={{ background: 'none', border: 'none', color: '#A3AED0', fontWeight: '600' }}>Cancel</button>
              <AddButton type="submit">Save</AddButton>
            </div>
          </form>
        </ModalContent>
      </Modal>
    </Container>
  );
};

export default ManageTestimonials;
