
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { Lock, User, Eye, EyeOff } from 'lucide-react';
import { dataStore } from '../utils/dataStore';

const LoginContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #0b0f19;
  padding: 20px;
`;

const LoginCard = styled.div`
  width: 100%;
  max-width: 420px;
  background: #1e293b;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 20px 50px rgba(0,0,0,0.3);
  border: 1px solid rgba(255, 255, 255, 0.05);
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 40px;
`;

const Title = styled.h1`
  font-size: 1.8rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 10px;
`;

const Subtitle = styled.p`
  color: #c0c0c0;
  font-size: 0.95rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 25px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 0.9rem;
  font-weight: 600;
  color: #94a3b8;
  margin-left: 4px;
`;

const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 16px 12px 45px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #111827;
  color: white;
  font-size: 0.95rem;
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: #b0c4de;
    box-shadow: 0 0 0 4px rgba(176, 196, 222, 0.1);
  }

  &::placeholder {
    color: #4b5563;
  }
`;

const IconWrapper = styled.div`
  position: absolute;
  left: 15px;
  color: #A3AED0;
  display: flex;
  align-items: center;
`;

const TogglePassword = styled.button`
  position: absolute;
  right: 15px;
  background: none;
  border: none;
  color: #A3AED0;
  cursor: pointer;
  display: flex;
  align-items: center;

  &:hover {
    color: #2b3674;
  }
`;

const Button = styled.button`
  background-color: #b0c4de;
  color: #0f172a;
  padding: 14px;
  border-radius: 12px;
  border: none;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-top: 10px;

  &:hover {
    background-color: #ffffff;
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(176, 196, 222, 0.2);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    background-color: #A3AED0;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const ErrorMessage = styled.div`
  background-color: #FFF5F5;
  color: #FF5B5B;
  padding: 12px;
  border-radius: 10px;
  font-size: 0.85rem;
  font-weight: 600;
  text-align: center;
  margin-bottom: 20px;
`;

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Mock delay
    setTimeout(() => {
      const user = dataStore.login(username, password);
      if (user) {
        navigate('/admin/dashboard');
      } else {
        setError('Invalid username or password');
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <LoginContainer>
      <LoginCard>
        <Header>
          <Title>Admin Login</Title>
          <Subtitle>Welcome back! Please enter your details.</Subtitle>
        </Header>

        {error && <ErrorMessage>{error}</ErrorMessage>}

        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Username</Label>
            <InputWrapper>
              <IconWrapper><User size={18} /></IconWrapper>
              <Input 
                type="text" 
                placeholder="Enter your username" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </InputWrapper>
          </FormGroup>

          <FormGroup>
            <Label>Password</Label>
            <InputWrapper>
              <IconWrapper><Lock size={18} /></IconWrapper>
              <Input 
                type={showPassword ? "text" : "password"} 
                placeholder="Enter your password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <TogglePassword 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </TogglePassword>
            </InputWrapper>
          </FormGroup>

          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Signing in...' : 'Sign In'}
          </Button>
        </Form>
        
        <div style={{ marginTop: '30px', textAlign: 'center', color: '#A3AED0', fontSize: '0.85rem' }}>
          <p>Demo Login: <b>admin</b> / <b>nsvm123</b></p>
        </div>
      </LoginCard>
    </LoginContainer>
  );
};

export default Login;
