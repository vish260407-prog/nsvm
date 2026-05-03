
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Plus, Trash2, Briefcase, Edit2 } from 'lucide-react';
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

const TableCard = styled.div`
  background: white;
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.02);
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 600px;
`;

const Th = styled.th`
  text-align: left;
  padding: 15px;
  color: #A3AED0;
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  border-bottom: 1px solid #F4F7FE;
`;

const Td = styled.td`
  padding: 20px 15px;
  color: #2b3674;
  font-weight: 600;
  border-bottom: 1px solid #F4F7FE;
`;

const ActionBtn = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 5px;
  border-radius: 8px;
  transition: all 0.2s ease;

  &.delete {
    color: #FF5B5B;
    &:hover { background-color: #FFF5F5; }
  }

  &.edit {
    color: #4318FF;
    &:hover { background-color: #F4F7FE; }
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

const ManageServices = () => {
  const [services, setServices] = useState([]);
  const [isModalOpen, setModalOpen] = useState(false);
  const [newService, setNewService] = useState({ title: '', description: '', icon: 'FaCubes' });

  useEffect(() => {
    setServices(dataStore.getServices());
  }, []);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newService.title || !newService.description) return;
    const added = dataStore.addService(newService);
    setServices([...services, added]);
    setModalOpen(false);
    setNewService({ title: '', description: '', icon: 'FaCubes' });
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this service?')) {
      dataStore.deleteService(id);
      setServices(services.filter(s => s.id !== id));
    }
  };

  return (
    <Container>
      <Header>
        <Title>Manage Services</Title>
        <AddButton onClick={() => setModalOpen(true)}>
          <Plus size={20} /> Add Service
        </AddButton>
      </Header>

      <TableCard>
        <Table>
          <thead>
            <tr>
              <Th>Icon</Th>
              <Th>Title</Th>
              <Th>Description</Th>
              <Th>Actions</Th>
            </tr>
          </thead>
          <tbody>
            {services.map((s) => (
              <tr key={s.id}>
                <Td><Briefcase size={20} color="#4318FF" /></Td>
                <Td>{s.title}</Td>
                <Td style={{ maxWidth: '300px', fontSize: '0.9rem', color: '#A3AED0' }}>
                  {s.description}
                </Td>
                <Td>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <ActionBtn className="delete" onClick={() => handleDelete(s.id)}>
                      <Trash2 size={18} />
                    </ActionBtn>
                  </div>
                </Td>
              </tr>
            ))}
          </tbody>
        </Table>
      </TableCard>

      <Modal $isOpen={isModalOpen}>
        <ModalContent>
          <h2 style={{ marginBottom: '30px', color: '#2b3674' }}>Add Service</h2>
          <form onSubmit={handleAdd}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>Title</label>
              <input 
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #E0E5F2' }}
                value={newService.title}
                onChange={e => setNewService({...newService, title: e.target.value})}
                required
              />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>Description</label>
              <textarea 
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #E0E5F2', minHeight: '100px' }}
                value={newService.description}
                onChange={e => setNewService({...newService, description: e.target.value})}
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

export default ManageServices;
