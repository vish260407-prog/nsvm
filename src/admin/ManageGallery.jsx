
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Plus, Trash2, Edit2, Image as ImageIcon, Search, Filter, Upload, RefreshCw } from 'lucide-react';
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

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
`;

const Title = styled.h1`
  font-size: 1.8rem;
  font-weight: 700;
  color: #ffffff;
`;

const AddButton = styled.button`
  background-color: #ffffff;
  color: #0f172a;
  padding: 12px 24px;
  border-radius: 12px;
  border: none;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: #f8fafc;
    box-shadow: 0 10px 20px rgba(255, 255, 255, 0.1);
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
`;

const Card = styled.div`
  background: white;
  padding: 30px;
  border-radius: 20px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.02);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 25px;
`;

const ProjectCard = styled.div`
  background: #1e293b;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  transition: all 0.2s ease;
  border: 1px solid rgba(255, 255, 255, 0.05);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 30px rgba(0,0,0,0.2);
  }
`;

const ProjectImage = styled.div`
  height: 200px;
  width: 100%;
  background-color: #F4F7FE;
  position: relative;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const ProjectInfo = styled.div`
  padding: 20px;
`;

const ProjectTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 5px;
`;

const CategoryTag = styled.span`
  background-color: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
`;

const ActionRow = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  gap: 15px;
`;

const EditButton = styled.button`
  color: #b0c4de;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  font-weight: 600;
  font-size: 0.9rem;

  &:hover {
    color: #ffffff;
  }
`;

const DeleteButton = styled.button`
  color: #FF5B5B;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  font-weight: 600;
  font-size: 0.9rem;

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
  padding: 20px;
`;

const ModalContent = styled.div`
  background: #1e293b;
  width: 100%;
  max-width: 500px;
  border-radius: 20px;
  padding: 40px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: white;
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

const Input = styled.input`
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #111827;
  color: white;

  &:focus {
    outline: none;
    border-color: #b0c4de;
  }
`;

const UploadArea = styled.div`
  border: 2px dashed #E0E5F2;
  border-radius: 12px;
  padding: 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  background: ${({ $hasImage }) => ($hasImage ? '#F4F7FE' : 'white')};

  &:hover {
    border-color: #4318FF;
    background: #F4F7FE;
  }
`;

const ImagePreview = styled.img`
  width: 100%;
  max-height: 200px;
  object-fit: cover;
  border-radius: 8px;
  margin-top: 10px;
`;

const Select = styled.select`
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #111827;
  color: white;

  &:focus {
    outline: none;
    border-color: #b0c4de;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 15px;
  margin-top: 30px;
`;

const CancelButton = styled.button`
  background: none;
  border: none;
  color: #A3AED0;
  font-weight: 600;
  cursor: pointer;
`;

const ManageGallery = () => {
  const [items, setItems] = useState([]);
  const [isModalOpen, setModalOpen] = useState(false);
  const [newItem, setNewItem] = useState({ 
    title: '', 
    category: 'Gates', 
    material: 'MS',
    img: '' 
  });
  const [editingId, setEditingId] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 1024 * 1024) { // 1MB limit for localStorage
        alert("Image size too large. Please select an image under 1MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewItem({ ...newItem, img: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResetIntro = () => {
    localStorage.removeItem('nsvm_intro_played');
    window.location.href = '/?reset=true'; // Redirect to home with a flag
  };

  useEffect(() => {
    setItems(dataStore.getGallery());
  }, []);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newItem.title || !newItem.img) return;

    if (editingId) {
      const updated = dataStore.updateGalleryItem({ ...newItem, id: editingId });
      setItems(items.map(i => i.id === editingId ? updated : i));
    } else {
      const addedItem = dataStore.addGalleryItem(newItem);
      setItems([...items, addedItem]);
    }
    
    setModalOpen(false);
    setEditingId(null);
    setNewItem({ 
      title: '', 
      category: 'Gates', 
      material: 'MS',
      img: '' 
    });
  };

  const handleEdit = (project) => {
    setNewItem({
      title: project.title,
      category: project.category,
      material: project.material,
      img: project.img
    });
    setEditingId(project.id);
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      dataStore.deleteGalleryItem(id);
      setItems(items.filter(i => i.id !== id));
    }
  };

  const categories = ['Gates', 'Shed Work', 'Roofing', 'Staircase', 'Metal & Sheet Work', 'Other Work'];
  const materials = ['MS', 'SS'];

  return (
    <Container>
      <Header>
        <Title>Gallery Management</Title>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={handleResetIntro}
            style={{
              padding: '12px',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              background: 'rgba(255, 255, 255, 0.05)',
              color: '#ffffff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: '600'
            }}
          >
            <RefreshCw size={18} /> Reset Intro
          </button>
          <AddButton onClick={() => setModalOpen(true)}>
            <Plus size={20} /> Add New Project
          </AddButton>
        </div>
      </Header>

      <Grid>
        {items.map((project) => (
          <ProjectCard key={project.id}>
            <ProjectImage>
              <img src={project.img} alt={project.title} />
            </ProjectImage>
            <ProjectInfo>
              <ProjectTitle>{project.title}</ProjectTitle>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <CategoryTag>{project.category}</CategoryTag>
                <CategoryTag style={{ background: '#E6FFFA', color: '#38B2AC' }}>{project.material}</CategoryTag>
              </div>
              <ActionRow>
                <EditButton onClick={() => handleEdit(project)}>
                  <Edit2 size={16} /> Edit
                </EditButton>
                <DeleteButton onClick={() => handleDelete(project.id)}>
                  <Trash2 size={16} /> Delete
                </DeleteButton>
              </ActionRow>
            </ProjectInfo>
          </ProjectCard>
        ))}
      </Grid>

      <Modal $isOpen={isModalOpen}>
        <ModalContent>
          <h2 style={{ marginBottom: '30px', color: '#ffffff' }}>{editingId ? 'Edit Project' : 'Add New Project'}</h2>
          <form onSubmit={handleAdd}>
            <FormGroup>
              <Label>Project Title</Label>
              <Input 
                type="text" 
                placeholder="e.g. Modern Sliding Gate"
                value={newItem.title}
                onChange={e => setNewItem({...newItem, title: e.target.value})}
                required
              />
            </FormGroup>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <FormGroup>
                <Label>Category</Label>
                <Select 
                  value={newItem.category}
                  onChange={e => setNewItem({...newItem, category: e.target.value})}
                >
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </Select>
              </FormGroup>

              <FormGroup>
                <Label>Material</Label>
                <Select 
                  value={newItem.material}
                  onChange={e => setNewItem({...newItem, material: e.target.value})}
                >
                  {materials.map(m => <option key={m} value={m}>{m}</option>)}
                </Select>
              </FormGroup>
            </div>

            <FormGroup>
              <Label>Project Photo</Label>
              <input 
                type="file" 
                id="imageUpload" 
                accept="image/*" 
                onChange={handleImageChange} 
                style={{ display: 'none' }}
              />
              <UploadArea 
                onClick={() => document.getElementById('imageUpload').click()}
                $hasImage={!!newItem.img}
              >
                {newItem.img ? (
                  <>
                    <ImagePreview src={newItem.img} />
                    <p style={{ fontSize: '0.8rem', color: '#4318FF', marginTop: '10px' }}>Click to change image</p>
                  </>
                ) : (
                  <div style={{ padding: '20px' }}>
                    <Upload size={30} color="#A3AED0" style={{ marginBottom: '10px' }} />
                    <p style={{ color: '#A3AED0', fontSize: '0.9rem' }}>Click to upload from gallery</p>
                  </div>
                )}
              </UploadArea>
            </FormGroup>

            <ButtonGroup>
              <CancelButton type="button" onClick={() => { setModalOpen(false); setEditingId(null); }}>Cancel</CancelButton>
              <AddButton type="submit">{editingId ? 'Update Project' : 'Save Project'}</AddButton>
            </ButtonGroup>
          </form>
        </ModalContent>
      </Modal>
    </Container>
  );
};

export default ManageGallery;
