import React from 'react';
import styled from 'styled-components';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const FooterContainer = styled.footer`
  background-color: var(--color-black);
  padding: 60px 5% 20px;
  border-top: 1px solid var(--color-grey);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto 40px;
`;

const FooterCol = styled.div`
  h3 {
    font-size: 1.5rem;
    margin-bottom: 20px;
    color: var(--color-white);
  }

  p {
    color: var(--color-light-grey);
    margin-bottom: 15px;
    line-height: 1.6;
  }
`;

const Logo = styled.div`
  font-size: 1.8rem;
  font-weight: 800;
  color: var(--color-white);
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-bottom: 15px;
  
  span {
    color: var(--color-metallic);
  }
`;

const QuickLinks = styled.ul`
  li {
    margin-bottom: 12px;
  }

  a {
    color: var(--color-light-grey);
    transition: var(--transition-smooth);

    &:hover {
      color: var(--color-metallic);
      padding-left: 5px;
    }
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 20px;

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    background-color: var(--color-grey);
    border-radius: 50%;
    color: var(--color-white);
    transition: var(--transition-smooth);

    &:hover {
      background-color: var(--color-metallic);
      color: var(--color-black);
      transform: translateY(-3px);
    }
  }
`;

const Copyright = styled.div`
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid var(--color-grey);
  color: var(--color-light-grey);
  font-size: 0.9rem;
`;

const Footer = () => {
  return (
    <FooterContainer>
      <Grid>
        <FooterCol>
          <Logo>NSVM <span>Industries</span></Logo>
          <p>Premium fabrication solutions tailored to your specific needs. Serving Coimbatore with trust and quality for over a decade.</p>
          <SocialLinks>
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
          </SocialLinks>
        </FooterCol>
        
        <FooterCol>
          <h3>Quick Links</h3>
          <QuickLinks>
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Our Services</a></li>
            <li><a href="#gallery">Project Gallery</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact">Contact</a></li>
          </QuickLinks>
        </FooterCol>

        <FooterCol>
          <h3>Business Hours</h3>
          <p><strong>Mon - Sat:</strong> 9:00 AM - 6:00 PM</p>
          <p><strong>Sunday:</strong> Closed</p>
        </FooterCol>
      </Grid>
      
      <Copyright>
        &copy; {new Date().getFullYear()} NSVM Industries. All Rights Reserved.
      </Copyright>
    </FooterContainer>
  );
};

export default Footer;
