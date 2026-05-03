import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const NavContainer = styled(motion.nav)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: ${({ $isScrolled }) => ($isScrolled ? '15px 5%' : '30px 5%')};
  background-color: ${({ $isScrolled }) => ($isScrolled ? 'rgba(15, 15, 15, 0.65)' : 'transparent')};
  backdrop-filter: ${({ $isScrolled }) => ($isScrolled ? 'blur(16px)' : 'none')};
  -webkit-backdrop-filter: ${({ $isScrolled }) => ($isScrolled ? 'blur(16px)' : 'none')};
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 1000;
  transition: padding 0.3s ease, background-color 0.3s ease, backdrop-filter 0.3s ease;
  border-bottom: ${({ $isScrolled }) => ($isScrolled ? '1px solid rgba(255, 255, 255, 0.05)' : 'none')};
`;

const Logo = styled.a`
  font-size: 1.8rem;
  font-weight: 800;
  color: var(--color-white);
  letter-spacing: 1px;
  text-transform: uppercase;
  
  span {
    color: var(--color-metallic);
  }
`;

const NavLinks = styled.ul`
  display: flex;
  gap: 30px;

  @media (max-width: 768px) {
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    background-color: var(--color-black);
    padding: ${({ $isOpen }) => ($isOpen ? '20px 5%' : '0 5%')};
    height: ${({ $isOpen }) => ($isOpen ? 'auto' : '0')};
    overflow: hidden;
    transition: var(--transition-smooth);
    border-bottom: ${({ $isOpen }) => ($isOpen ? '1px solid var(--color-grey)' : 'none')};
  }
`;

const NavItem = styled.li`
  a {
    font-size: 1rem;
    font-weight: 500;
    color: var(--color-light-grey);
    transition: var(--transition-smooth);

    &:hover {
      color: var(--color-metallic);
    }
  }

  @media (max-width: 768px) {
    margin: 10px 0;
  }
`;

const MenuToggle = styled.div`
  display: none;
  font-size: 1.5rem;
  color: var(--color-white);
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <NavContainer 
      $isScrolled={isScrolled}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <Logo href="#">NSVM <span>Industries</span></Logo>
      <MenuToggle onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FiX /> : <FiMenu />}
      </MenuToggle>
      <NavLinks $isOpen={isOpen}>
        <NavItem><a href="#home" onClick={() => setIsOpen(false)}>Home</a></NavItem>
        <NavItem><a href="#services" onClick={() => setIsOpen(false)}>Services</a></NavItem>
        <NavItem><a href="#gallery" onClick={() => setIsOpen(false)}>Gallery</a></NavItem>
        <NavItem><a href="#about" onClick={() => setIsOpen(false)}>About</a></NavItem>
        <NavItem><a href="#contact" onClick={() => setIsOpen(false)}>Contact</a></NavItem>
      </NavLinks>
    </NavContainer>
  );
};

export default Navbar;
