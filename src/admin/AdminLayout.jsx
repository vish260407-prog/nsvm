
import React, { useState } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { 
  LayoutDashboard, 
  Image as ImageIcon, 
  Briefcase, 
  MessageSquare, 
  Users, 
  LogOut, 
  Menu, 
  X,
  ChevronRight,
  DollarSign,
  Save,
  Download,
  CheckCircle2
} from 'lucide-react';
import { dataStore } from '../utils/dataStore';

const AdminContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: #0b0f19; /* Deep Dark */
  color: #ffffff;
`;

const Sidebar = styled.aside`
  width: 280px;
  background-color: #111827;
  padding: 30px 20px;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
  position: fixed;
  height: 100vh;
  z-index: 100;
  border-right: 1px solid rgba(255, 255, 255, 0.05);

  @media (max-width: 1024px) {
    transform: ${({ $isOpen }) => ($isOpen ? 'translateX(0)' : 'translateX(-100%)')};
  }
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: 800;
  margin-bottom: 50px;
  color: #ffffff; /* Brighter Logo */
  letter-spacing: 1px;
  text-transform: uppercase;
`;

const NavLinks = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
`;

const NavLinkItem = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px 20px;
  text-decoration: none;
  color: ${({ $active }) => ($active ? '#ffffff' : '#94a3b8')};
  font-weight: 600;
  border-radius: 12px;
  transition: all 0.2s ease;
  background-color: ${({ $active }) => ($active ? 'rgba(255, 255, 255, 0.1)' : 'transparent')};
  border: 1px solid ${({ $active }) => ($active ? 'rgba(255, 255, 255, 0.1)' : 'transparent')};

  &:hover {
    background-color: rgba(255, 255, 255, 0.08);
    color: #ffffff;
  }

  svg {
    width: 20px;
    height: 20px;
  }
`;

const LogoutButton = styled.button`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px 20px;
  background: none;
  border: none;
  color: #A3AED0;
  font-weight: 600;
  cursor: pointer;
  border-radius: 12px;
  transition: all 0.2s ease;
  margin-top: auto;

  &:hover {
    background-color: rgba(255, 91, 91, 0.1);
    color: #FF5B5B;
  }
`;

const SidebarActions = styled.div`
  margin-top: 30px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  background-color: ${({ $primary }) => ($primary ? '#ffffff' : 'rgba(255, 255, 255, 0.05)')};
  color: ${({ $primary }) => ($primary ? '#0f172a' : '#ffffff')};
  border: none;
  border-radius: 12px;
  font-weight: 700;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    background-color: ${({ $primary }) => ($primary ? '#f8fafc' : 'rgba(255, 255, 255, 0.1)')};
  }

  svg {
    width: 18px;
    height: 18px;
  }
`;

const Toast = styled.div`
  position: fixed;
  bottom: 30px;
  right: 30px;
  background: #10b981;
  color: white;
  padding: 15px 25px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  z-index: 1000;
  font-weight: 600;
  animation: slideUp 0.3s ease-out;

  @keyframes slideUp {
    from { transform: translateY(100px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
`;

const MainContent = styled.main`
  flex: 1;
  margin-left: 280px;
  padding: 40px;
  width: calc(100% - 280px);

  @media (max-width: 1024px) {
    margin-left: 0;
    width: 100%;
    padding: 20px;
    padding-top: 80px;
  }
`;

const TopBar = styled.header`
  display: none;
  @media (max-width: 1024px) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 15px 20px;
    background: #111827;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 90;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  }
`;

const MenuButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: #ffffff;
`;

const Overlay = styled.div`
  display: none;
  @media (max-width: 1024px) {
    display: ${({ $isOpen }) => ($isOpen ? 'block' : 'none')};
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0,0,0,0.3);
    z-index: 95;
    backdrop-filter: blur(4px);
  }
`;

const AdminLayout = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    dataStore.logout();
    navigate('/admin/login');
  };

  const handleSaveAll = () => {
    // Current logic saves to localStorage
    const data = dataStore.getAllData();
    dataStore.saveAllData(data);
    
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleDownload = () => {
    const data = dataStore.getAllData();
    const dataStr = JSON.stringify(data, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `nsvm_data_backup_${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { path: '/admin/dashboard', icon: <LayoutDashboard />, label: 'Dashboard' },
    { path: '/admin/gallery', icon: <ImageIcon />, label: 'Gallery' },
    { path: '/admin/services', icon: <Briefcase />, label: 'Services' },
    { path: '/admin/testimonials', icon: <MessageSquare />, label: 'Testimonials' },
    { path: '/admin/pricing', icon: <DollarSign />, label: 'Pricing Settings' },
    { path: '/admin/leads', icon: <Users />, label: 'Leads' },
  ];

  return (
    <AdminContainer>
      <TopBar>
        <Logo>NSVM Admin</Logo>
        <MenuButton onClick={() => setSidebarOpen(true)}>
          <Menu />
        </MenuButton>
      </TopBar>

      <Overlay $isOpen={isSidebarOpen} onClick={() => setSidebarOpen(false)} />

      <Sidebar $isOpen={isSidebarOpen}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '50px' }}>
          <Logo>
            NSVM Admin
          </Logo>
          {isSidebarOpen && (
            <MenuButton onClick={() => setSidebarOpen(false)}>
              <X />
            </MenuButton>
          )}
        </div>

        <NavLinks>
          {navItems.map((item) => (
            <NavLinkItem 
              key={item.path} 
              to={item.path} 
              $active={isActive(item.path)}
              onClick={() => setSidebarOpen(false)}
            >
              {item.icon}
              {item.label}
              {isActive(item.path) && <ChevronRight style={{ marginLeft: 'auto', width: '16px' }} />}
            </NavLinkItem>
          ))}

          <SidebarActions>
            <ActionButton $primary onClick={handleSaveAll}>
              <Save />
              Save All Changes
            </ActionButton>
            <ActionButton onClick={handleDownload}>
              <Download />
              Download Backup
            </ActionButton>
          </SidebarActions>
        </NavLinks>

        <LogoutButton onClick={handleLogout}>
          <LogOut />
          Logout
        </LogoutButton>
      </Sidebar>

      <MainContent>
        <Outlet />
      </MainContent>

      {showToast && (
        <Toast>
          <CheckCircle2 size={20} />
          Changes saved successfully!
        </Toast>
      )}
    </AdminContainer>
  );
};

export default AdminLayout;
