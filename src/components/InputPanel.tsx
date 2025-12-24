// src/components/InputPanel.jsx
import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import countries from '../utils/countries';
import axios from 'axios';
interface InputPanelProps {
  loading: boolean;
  onSubmit: (data: {
    topic: string;
    country: string;
  }) => void;
}
const PanelContainer = styled.div`
  padding: 40px 0;
`;

const PanelTitle = styled.h2`
  font-size: 2.2rem;
  font-weight: 700;
  margin-bottom: 10px;
  color: var(--primary-text);
`;

const PanelSubtitle = styled.p`
  color: var(--secondary-text);
  margin-bottom: 30px;
  font-size: 1.1rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 800px;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-weight: 500;
  color: var(--primary-text);
  font-size: 0.95rem;
`;

const Input = styled.input`
  padding: 16px 20px;
  border-radius: 12px;
  border: 1px solid var(--glass-border);
  background: var(--card-bg);
  color: var(--primary-text);
  font-size: 1rem;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: var(--accent-copper);
    box-shadow: 0 0 0 2px rgba(184, 115, 51, 0.2);
  }
`;

const Select = styled.select`
  padding: 16px 20px;
  border-radius: 12px;
  border: 1px solid var(--glass-border);
  background: var(--card-bg);
  color: var(--primary-text);
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: var(--accent-copper);
    box-shadow: 0 0 0 2px rgba(184, 115, 51, 0.2);
  }
  
  option {
    background: var(--secondary-bg);
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  margin-top: 10px;
`;

const SubmitButton = styled(motion.button)`
  padding: 16px 32px;
  border-radius: 12px;
  background: var(--gradient-2);
  color: white;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: rgba(255, 255, 255, 0.2);
    transition: left 0.5s ease;
  }
  
  &:hover::before {
    left: 100%;
  }
`;

const InputPanel: React.FC<InputPanelProps> = ({ onSubmit, loading }) => {
  const [topic, setTopic] = useState('');
  const [country, setCountry] = useState('us');

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (topic.trim() && !loading) {
      axios.post("https://parrot-giving-daily.ngrok-free.app/webhook-test/601e7986-055d-4bab-a869-6a6ac82785ca", {
        topic, 
        country
      })
      onSubmit({ topic, country });
      console.log({ topic, country });
    }
  };

  return (
    <PanelContainer>
      <div className="container">
        <PanelTitle>Keyword Research</PanelTitle>
        <PanelSubtitle>
          Enter a topic or seed keyword to discover related keywords with SEO metrics
        </PanelSubtitle>

        <Form onSubmit={handleSubmit}>
          <InputGroup>
            <Label htmlFor="topic">Topic or Seed Keyword</Label>
            <Input
              id="topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. sustainable fashion"
              disabled={loading}
              className="focus-glow"
              required
            />
          </InputGroup>

          <InputGroup>
            <Label htmlFor="country">Target Country</Label>
            <Select
              id="country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              disabled={loading}
              className="focus-glow"
            >
              {countries.map((country: any) => (
                <option key={country.code} value={country.code}>
                  {country.name}
                </option>
              ))}
            </Select>
          </InputGroup>

          <ButtonContainer>
            <SubmitButton
              type="submit"
              disabled={!topic.trim() || loading}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? 'Analyzing...' : 'Analyze Keywords'}
            </SubmitButton>
          </ButtonContainer>
        </Form>
      </div>
    </PanelContainer>
  );
};

export default InputPanel;