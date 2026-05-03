import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaPhone, FaMapMarkerAlt, FaEnvelope, FaCheckCircle } from 'react-icons/fa';
import { dataStore } from '../utils/dataStore';

const Section = styled.section`
  padding: 100px 5%;
  background-color: var(--color-dark-grey);

  @media (max-width: 768px) {
    padding: 60px 5%;
  }
`;

const SectionHeader = styled(motion.div)`
  text-align: center;
  margin-bottom: 60px;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 15px;
  position: relative;
  display: inline-block;

  @media (max-width: 768px) {
    font-size: 2rem;
  }

  &::after {
    content: '';
    position: absolute;
    width: 60px;
    height: 3px;
    background-color: var(--color-metallic);
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
  }
`;

const Container = styled.div`
  display: flex;
  max-width: 1200px;
  margin: 0 auto;
  gap: 50px;

  @media (max-width: 968px) {
    flex-direction: column;
  }
`;

const ContactInfo = styled(motion.div)`
  flex: 1;
  background-color: var(--color-grey);
  padding: 40px;
  border-radius: 8px;
`;

const InfoItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 30px;

  svg {
    font-size: 1.5rem;
    color: var(--color-metallic);
    margin-top: 5px;
  }

  div {
    h4 {
      font-size: 1.2rem;
      margin-bottom: 5px;
    }
    p {
      color: var(--color-light-grey);
      line-height: 1.5;
    }
  }
`;

const MapContainer = styled.div`
  margin-top: 40px;
  width: 100%;
  height: 250px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--color-grey);

  iframe {
    width: 100%;
    height: 100%;
    border: none;
    filter: invert(90%) hue-rotate(180deg) contrast(100%); /* Optional: makes map dark mode */
  }
`;

const ContactForm = styled(motion.form)`
  flex: 1.5;
  background-color: var(--color-black);
  padding: 40px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  position: relative;
`;

const Input = styled.input`
  width: 100%;
  padding: 15px;
  background-color: var(--color-grey);
  border: 1px solid transparent;
  border-radius: 4px;
  color: var(--color-white);
  font-family: inherit;
  font-size: 1rem;
  transition: var(--transition-smooth);

  &:focus {
    border-color: var(--color-metallic);
    outline: none;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 15px;
  background-color: var(--color-grey);
  border: 1px solid transparent;
  border-radius: 4px;
  color: var(--color-white);
  font-family: inherit;
  font-size: 1rem;
  min-height: 150px;
  resize: vertical;
  transition: var(--transition-smooth);

  &:focus {
    border-color: var(--color-metallic);
    outline: none;
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 15px;

  @media (max-width: 500px) {
    flex-direction: column;
  }
`;

const SubmitButton = styled(motion.button)`
  background-color: var(--color-white);
  color: var(--color-black);
  padding: 15px 30px;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 4px;
  flex: 1;
  transition: var(--transition-smooth);
  cursor: pointer;

  &:hover {
    background-color: var(--color-metallic);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const WhatsAppButton = styled(motion.a)`
  background-color: #25D366;
  color: white;
  padding: 15px 30px;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex: 1;
  transition: var(--transition-smooth);
  text-decoration: none;

  &:hover {
    background-color: #128C7E;
  }
`;

const SuccessOverlay = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(15, 15, 15, 0.9);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  z-index: 10;
  text-align: center;
  padding: 20px;

  svg {
    font-size: 4rem;
    color: #48BB78;
    margin-bottom: 20px;
  }

  h3 {
    font-size: 1.5rem;
    margin-bottom: 10px;
  }

  p {
    color: var(--color-light-grey);
  }
`;

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock network delay
    setTimeout(() => {
      dataStore.addLead(formData);
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', phone: '', email: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1000);
  };

  return (
    <Section id="contact">
      <SectionHeader
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        <Title>Get In Touch</Title>
      </SectionHeader>
      <Container>
        <ContactInfo
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <InfoItem>
            <FaMapMarkerAlt />
            <div>
              <h4>Location</h4>
              <p> No. 8, LGB Nagar 2nd Street, Ramakrishnapuram, Saravanampatti, Coimbatore, Tamil Nadu 641006 <br /> India</p>
            </div>
          </InfoItem>
          <InfoItem>
            <FaPhone />
            <div>
              <h4>Phone</h4>
              <p>+91 98433 39558</p>
            </div>
          </InfoItem>
          <InfoItem>
            <FaEnvelope />
            <div>
              <h4>Email</h4>
              <p>nsvmindustries@gmail.com</p>
            </div>
          </InfoItem>
          
          <MapContainer>
            <iframe 
              src="https://maps.google.com/maps?q=No.%208,%20LGB%20Nagar%202nd%20Street,%20Ramakrishnapuram,%20Saravanampatti,%20Coimbatore&t=&z=14&ie=UTF8&iwloc=&output=embed" 
              title="Google Maps Location"
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </MapContainer>
        </ContactInfo>

        <ContactForm
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <AnimatePresence>
            {isSuccess && (
              <SuccessOverlay
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <FaCheckCircle />
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. We will get back to you shortly.</p>
              </SuccessOverlay>
            )}
          </AnimatePresence>

          <Input 
            type="text" 
            placeholder="Your Name" 
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
            required 
          />
          <Input 
            type="tel" 
            placeholder="Your Phone Number" 
            value={formData.phone}
            onChange={e => setFormData({...formData, phone: e.target.value})}
            required 
          />
          <Input 
            type="email" 
            placeholder="Your Email (Optional)" 
            value={formData.email}
            onChange={e => setFormData({...formData, email: e.target.value})}
          />
          <TextArea 
            placeholder="How can we help you?" 
            value={formData.message}
            onChange={e => setFormData({...formData, message: e.target.value})}
            required
          ></TextArea>
          
          <ButtonContainer>
            <SubmitButton
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </SubmitButton>
            <WhatsAppButton
              href="https://wa.me/919843339558"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaWhatsapp /> WhatsApp Us
            </WhatsAppButton>
          </ButtonContainer>
        </ContactForm>
      </Container>
    </Section>
  );
};

export default Contact;
