// src/App.jsx
import React, { useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { GlobalStyles } from './styles/GlobalStyles';
import Header from './components/Header';
import InputPanel from './components/InputPanel';
import ResultsSection from './components/ResultSection';
import useApi from './hooks/useApi';
import apiService from './Services/apiService';

const AppContainer = styled.div`
  min-height: 100vh;
  background: var(--gradient-1);
  display: flex;
  flex-direction: column;
`;

const MainContent = styled.main`
  flex: 1;
  padding: 20px 0;
`;

const App = () => {
  const { data, loading, error, execute } = useApi(apiService.analyzeKeywords);
  const [results, setResults] = useState(null);

  const handleAnalyze = async (formData: { topic: string; country: string }) => {
    try {
      const response = await execute(formData);
      if (response.success) {
        setResults(response.data);
      }
    } catch (err) {
      console.error('Error analyzing keywords:', err);
    }
  };

  return (
    <>
      <GlobalStyles />
      <AppContainer>
        <Header />
        <MainContent>
          <InputPanel onSubmit={handleAnalyze} loading={loading} />
          <ResultsSection results={results} loading={loading} />
        </MainContent>
      </AppContainer>
    </>
  );
};

export default App;