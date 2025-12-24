// src/components/ResultsSection.jsx
import React, { useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import KeywordCard from './KeywordCard';

const ResultsContainer = styled.div`
  padding: 40px 0 80px;
`;

const ResultsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
`;

const ResultsTitle = styled.h2`
  font-size: 1.8rem;
  font-weight: 700;
`;

const ResultsCount = styled.span`
  background: var(--gradient-2);
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
`;

const ResultsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: var(--secondary-text);
`;

const EmptyStateTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 10px;
  color: var(--primary-text);
`;

const LoadingState = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
`;

const SkeletonCard = styled.div`
  height: 200px;
  border-radius: 16px;
`;

const ResultsSection: React.FC<{ results: any; loading: boolean }> = ({ results, loading }) => {
    if (!results && !loading) {
        return (
            <ResultsContainer>
                <div className="container">
                    <EmptyState>
                        <EmptyStateTitle>No Results Yet</EmptyStateTitle>
                        <p>Enter a topic and click "Analyze Keywords" to get started</p>
                    </EmptyState>
                </div>
            </ResultsContainer>
        );
    }

    return (
        <ResultsContainer>
            <div className="container">
                <ResultsHeader>
                    <ResultsTitle>Keyword Analysis</ResultsTitle>
                    {results && <ResultsCount>{results.length} keywords</ResultsCount>}
                </ResultsHeader>

                {loading ? (
                    <LoadingState>
                        {[...Array(6)].map((_, index) => (
                            <SkeletonCard key={index} className="skeleton" />
                        ))}
                    </LoadingState>
                ) : (
                    <AnimatePresence>
                        <ResultsGrid>
                            {results.map((keyword: any, index: any) => (
                                <KeywordCard
                                    key={keyword.keyword}
                                    keyword={keyword}
                                    index={index}
                                />
                            ))}
                        </ResultsGrid>
                    </AnimatePresence>
                )}
            </div>
        </ResultsContainer>
    );
};

export default ResultsSection;