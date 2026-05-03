
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Plus, Trash2, Briefcase } from 'lucide-react';
import { dataStore } from '../utils/dataStore';

const Container = styled.div`display: flex; flex-direction: column; gap: 30px;`;
const Header = styled.div`display: flex; justify-content: space-between; align-items: center;`;
const Title = styled.h1`font-size: 1.8rem; font-weight: 700; color: #ffffff;`;

const AddButton = styled.button`
  background-color: #ffffff; color: #0f172a; padding: 12px 24px;
  border-radius: 12px; border: none; font-weight: 700;
  display: flex; align-items: center; gap: 10px; cursor: pointer;
  &:hover { background-color: #f8fafc; }
`;

const TableCard = styled.div`
  background: #1e293b; border-radius: 20px; padding: 30px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  border: 1px solid rgba(255,255,255,0.05); overflow-x: auto;
`;

const Table = styled.table`width: 100%; border-collapse: collapse; min-width: 600px;`;
const Th = styled.th`text-align: left; padding: 15px; color: #A3AED0; font-size: 0.85rem; font-weight: 700; text-transform: uppercase; border-bottom: 1px solid rgba(255,255,255,0.05);`;
const Td = styled.td`padding: 20px 15px; color: #ffffff; font-weight: 600; border-bottom: 1px solid rgba(255,255,255,0.05);`;

const ActionBtn = styled.button`
  background: none; border: none; cursor: pointer; padding: 5px; border-radius: 8px;
  &.delete { color: #FF5B5B; &:hover { background-color: rgba(255,91,91,0.1); } }
`;

const Modal = styled.div`
  position: fixed; top:0; left:0; right:0; bottom:0;
  background: rgba(0,0,0,0.5);
  display: ${({ $isOpen }) => ($isOpen ? 'flex' : 'none')};
  align-items: center; justify-content: center; z-index: 1000;
`;

const ModalContent = styled.div`
  background: #1e293b; width: 100%; max-width: 500px;
  border-radius: 20px; padding: 40px;
  border: 1px solid rgba(255,255,255,0.1); color: white;
`;

const ManageServices = () => {
  const [services, setServices] = useState([]);
  const [isModalOpen, setModalOpen] = useState(false);
  const [newService, setNewService] = useState({ title: '', description: '', icon: 'FaCubes' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const unsubscribe = dataStore.getServices((data) => setServices(data));
    return () => unsubscribe();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newService.title || !newService.description) return;
    setSaving(true);
    await dataStore.addService(newService);
    setSaving(false);
    setModalOpen(false);
    setNewService({ title: '', description: '', icon: 'FaCubes' });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this service?')) {
      await dataStore.deleteService(id);
    }
  };

  const inputStyle = { width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)', background: '#111827', color: 'white', fontFamily: 'inherit' };

  return (
    <Container>
      <Header>
        <Title>Manage Services</Title>
        <AddButton onClick={() => setModalOpen(true)}><Plus size={20} /> Add Service</AddButton>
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
                <Td><Briefcase size={20} color="#b0c4de" /></Td>
                <Td>{s.title}</Td>
                <Td style={{ maxWidth: '300px', fontSize: '0.9rem', color: '#A3AED0' }}>{s.description}</Td>
                <Td>
                  <ActionBtn className="delete" onClick={() => handleDelete(s.id)}>
                    <Trash2 size={18} />
                  </ActionBtn>
                </Td>
              </tr>
            ))}
          </tbody>
        </Table>
      </TableCard>

      <Modal $isOpen={isModalOpen}>
        <ModalContent>
          <h2 style={{ marginBottom: '30px' }}>Add Service</h2>
          <form onSubmit={handleAdd}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#94a3b8' }}>Title</label>
              <input style={inputStyle} value={newService.title} onChange={e => setNewService({ ...newService, title: e.target.value })} required />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#94a3b8' }}>Description</label>
              <textarea style={{ ...inputStyle, minHeight: '100px' }} value={newService.description} onChange={e => setNewService({ ...newService, description: e.target.value })} required />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px' }}>
              <button type="button" onClick={() => setModalOpen(false)} style={{ background: 'none', border: 'none', color: '#A3AED0', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
              <AddButton type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save'}</AddButton>
            </div>
          </form>
        </ModalContent>
      </Modal>
    </Container>
  );
};

export default ManageServices;
