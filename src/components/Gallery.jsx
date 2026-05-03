import React, { useState, useEffect, useMemo } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiX, FiSearch, FiFilter, FiGrid, 
  FiLayout, FiHome, FiTrendingUp, FiLayers,
  FiChevronRight, FiChevronUp, FiMoreHorizontal,
  FiArrowLeft
} from 'react-icons/fi';
import { dataStore } from '../utils/dataStore';

// --- Animations ---
const shine = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

// --- Styled Components ---
const GallerySection = styled.section`
  padding: 100px 5%;
  background-color: #0f172a; /* Deep Navy / Charcoal */
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 60px 5%;
  }
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 60px;
`;

const Title = styled(motion.h2)`
  font-size: 3rem;
  font-weight: 800;
  color: white;
  margin-bottom: 20px;
  
  span {
    background: linear-gradient(135deg, #f6d365 0%, #fda085 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const FilterWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto 60px auto;
  position: relative;
  z-index: 10;
`;

const GlassContainer = styled.div`
  background: rgba(30, 41, 59, 0.4);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 40px;
  padding: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
  overflow-x: auto;
  scrollbar-width: none;
  scroll-snap-type: x mandatory;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);

  &::-webkit-scrollbar {
    display: none;
  }

  @media (max-width: 768px) {
    padding: 8px;
    border-radius: 30px;
  }
`;

const CategoryPill = styled(motion.button)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  border-radius: 30px;
  background: ${({ $active }) => $active ? 
    'linear-gradient(135deg, #d4af37 0%, #f9e29c 50%, #d4af37 100%)' : 
    'transparent'};
  background-size: 200% auto;
  color: ${({ $active }) => $active ? '#0f172a' : '#94a3b8'};
  font-weight: 700;
  font-size: 0.95rem;
  border: none;
  cursor: pointer;
  white-space: nowrap;
  scroll-snap-align: start;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;

  ${({ $active }) => $active && css`
    animation: ${shine} 4s linear infinite;
    box-shadow: 0 10px 25px rgba(212, 175, 55, 0.3), 0 0 15px rgba(212, 175, 55, 0.1);
    transform: scale(1.05);
  `}

  &:hover {
    ${({ $active }) => !$active && css`
      background: rgba(255, 255, 255, 0.05);
      color: white;
    `}
  }

  svg {
    font-size: 1.2rem;
  }

  @media (max-width: 768px) {
    padding: 10px 20px;
    font-size: 0.85rem;
  }
`;

const Badge = styled.span`
  font-size: 0.7rem;
  padding: 2px 8px;
  background: ${({ $active }) => $active ? 'rgba(15, 23, 42, 0.1)' : 'rgba(255, 255, 255, 0.1)'};
  border-radius: 10px;
  margin-left: 4px;
  font-weight: 800;
`;

const SearchRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 30px;
  gap: 20px;
  flex-wrap: wrap;
`;

const SearchBar = styled.div`
  position: relative;
  flex: 1;
  min-width: 300px;
  
  input {
    width: 100%;
    padding: 15px 15px 15px 50px;
    background: rgba(30, 41, 59, 0.5);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 20px;
    color: white;
    backdrop-filter: blur(10px);
    
    &:focus { outline: none; border-color: #d4af37; }
  }
  
  svg {
    position: absolute;
    left: 20px;
    top: 50%;
    transform: translateY(-50%);
    color: #94a3b8;
  }
`;

const CategoryGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const CategoryCard = styled(motion.div)`
  position: relative;
  height: 400px;
  border-radius: 30px;
  overflow: hidden;
  cursor: pointer;
  background: #1e293b;
  border: 1px solid rgba(255, 255, 255, 0.05);
  box-shadow: 0 20px 40px rgba(0,0,0,0.2);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  &:hover img {
    transform: scale(1.1);
  }

  .content {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 40px;
    background: linear-gradient(to top, rgba(15, 23, 42, 0.9) 0%, transparent 100%);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .icon {
    width: 50px;
    height: 50px;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #f9e29c;
    font-size: 1.5rem;
    margin-bottom: 10px;
  }

  h3 {
    color: white;
    font-size: 1.8rem;
    font-weight: 800;
  }

  p {
    color: #94a3b8;
    font-size: 1rem;
    font-weight: 600;
  }
`;

const BackButton = styled(motion.button)`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: white;
  padding: 12px 24px;
  border-radius: 15px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  margin-bottom: 30px;
  backdrop-filter: blur(10px);
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateX(-5px);
  }
`;

const Grid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
`;

const Card = styled(motion.div)`
  position: relative;
  border-radius: 24px;
  overflow: hidden;
  aspect-ratio: 4/5;
  cursor: pointer;
  background: #1e293b;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  &:hover img {
    transform: scale(1.1);
  }
`;

const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    to top,
    rgba(15, 23, 42, 0.95) 0%,
    rgba(15, 23, 42, 0.4) 50%,
    transparent 100%
  );
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 30px;
  opacity: 0;
  transition: opacity 0.4s ease;

  ${Card}:hover & {
    opacity: 1;
  }
`;

const CardInfo = styled.div`
  transform: translateY(20px);
  transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);

  ${Card}:hover & {
    transform: translateY(0);
  }

  h3 {
    color: white;
    font-size: 1.5rem;
    margin-bottom: 10px;
  }

  .tags {
    display: flex;
    gap: 10px;
    span {
      font-size: 0.8rem;
      color: #f9e29c;
      text-transform: uppercase;
      letter-spacing: 1px;
      font-weight: 700;
    }
  }
`;

const Lightbox = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(2, 6, 23, 0.98);
  z-index: 2000;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px;
  backdrop-filter: blur(15px);
`;

const categoryIcons = {
  'All': <FiGrid />,
  'Gates': <FiLayout />,
  'Shed Work': <FiHome />,
  'Roofing': <FiChevronUp />,
  'Staircase': <FiTrendingUp />,
  'Metal & Sheet Work': <FiLayers />,
  'Other Work': <FiMoreHorizontal />
};

const Gallery = () => {
  const [projects, setProjects] = useState(() => dataStore.getGallery());
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [activeType, setActiveType] = useState('All'); // 'All' means overview, else specific category
  const [search, setSearch] = useState('');
  const [lightboxImage, setLightboxImage] = useState(null);

  const categories = ['Gates', 'Shed Work', 'Roofing', 'Staircase', 'Metal & Sheet Work', 'Other Work'];

  const categoryData = useMemo(() => {
    return categories.map(cat => {
      const catProjects = projects.filter(p => p.category === cat);
      return {
        name: cat,
        count: catProjects.length,
        representativeImage: catProjects[0]?.img || 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
        icon: categoryIcons[cat]
      };
    }).filter(c => c.count > 0);
  }, [projects]);

  useEffect(() => {
    let result = [...projects];
    if (activeType !== 'All') {
      result = result.filter(p => p.category === activeType);
    }
    if (search) {
      result = result.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
    }
    setFilteredProjects(result);
  }, [activeType, search, projects]);

  const categories = ['All', 'Gates', 'Shed Work', 'Roofing', 'Staircase', 'Metal & Sheet Work', 'Other Work'];

  return (
    <GallerySection id="gallery">
      <SectionHeader>
        <Title
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {activeType === 'All' ? (
            <>Our <span>Legacy in Steel</span></>
          ) : (
            <>Category: <span>{activeType}</span></>
          )}
        </Title>
      </SectionHeader>

      <FilterWrapper>
        {activeType !== 'All' && (
          <BackButton 
            onClick={() => { setActiveType('All'); setSearch(''); }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <FiArrowLeft /> Back to Works
          </BackButton>
        )}

        <SearchRow>
          <SearchBar>
            <FiSearch />
            <input 
              type="text" 
              placeholder={activeType === 'All' ? "Search all works..." : `Search in ${activeType}...`} 
              value={search}
              onChange={e => {
                setSearch(e.target.value);
                // If searching, we might want to stay in 'All' or auto-filter
              }}
            />
          </SearchBar>
        </SearchRow>
      </FilterWrapper>

      <AnimatePresence mode="wait">
        {activeType === 'All' && !search ? (
          <CategoryGrid
            key="category-grid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
          >
            {categoryData.map((cat, index) => (
              <CategoryCard
                key={cat.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setActiveType(cat.name)}
              >
                <img src={cat.representativeImage} alt={cat.name} />
                <div className="content">
                  <div className="icon">{cat.icon}</div>
                  <h3>{cat.name}</h3>
                  <p>{cat.count} Masterpieces</p>
                </div>
              </CategoryCard>
            ))}
          </CategoryGrid>
        ) : (
          <Grid 
            key="project-grid"
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {filteredProjects.map(project => (
              <Card
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={() => setLightboxImage(project.img)}
              >
                <img src={project.img} alt={project.title} />
                <Overlay>
                  <CardInfo>
                    <h3>{project.title}</h3>
                    <div className="tags">
                      <span>{project.material}</span>
                      <span>•</span>
                      <span>{project.category}</span>
                    </div>
                  </CardInfo>
                </Overlay>
              </Card>
            ))}
          </Grid>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {lightboxImage && (
          <Lightbox
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
          >
            <motion.button
              style={{ position: 'absolute', top: 40, right: 40, background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}
              onClick={() => setLightboxImage(null)}
            >
              <FiX size={40} />
            </motion.button>
            <motion.img 
              src={lightboxImage} 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              style={{ maxWidth: '90%', maxHeight: '90%', borderRadius: '20px', boxShadow: '0 50px 100px rgba(0,0,0,0.5)' }}
            />
          </Lightbox>
        )}
      </AnimatePresence>
    </GallerySection>
  );
};

export default Gallery;
