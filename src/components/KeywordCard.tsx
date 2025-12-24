import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";

/* =======================
   Types & Interfaces
======================= */

interface KeywordData {
  keyword: string;
  density: number;
  relevanceScore: number;
  searchVolume: number;
  intent: "commercial" | "informational" | "navigational" | "transactional";
}

interface KeywordCardProps {
  keyword: KeywordData;
  index: number;
}

interface DensityFillProps {
  percentage: number;
}

interface IntentTagProps {
  intent: KeywordData["intent"];
}

/* =======================
   Styled Components
======================= */

const Card = styled(motion.div)`
  padding: 24px;
  border-radius: 16px;
  background: var(--card-bg);
  border: 1px solid var(--glass-border);
  box-shadow: 0 8px 32px 0 var(--glass-shadow);
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: var(--gradient-2);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
  }

  &:hover::before {
    transform: scaleX(1);
  }
`;

const Keyword = styled.h3`
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 16px;
  color: var(--primary-text);
`;

const MetricContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: auto;
`;

const MetricRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const MetricLabel = styled.span`
  color: var(--secondary-text);
  font-size: 0.9rem;
`;

const MetricValue = styled.span`
  font-weight: 600;
  color: var(--primary-text);
`;

const DensityBar = styled.div`
  height: 6px;
  width: 100%;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
`;

const DensityFill = styled.div<DensityFillProps>`
  height: 100%;
  background: var(--gradient-2);
  border-radius: 3px;
  width: ${({ percentage }) => percentage}%;
`;

const IntentTag = styled.span<IntentTagProps>`
  display: inline-block;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  margin-top: 16px;

  background: ${({ intent }) => {
    switch (intent) {
      case "commercial":
        return "rgba(184, 115, 51, 0.2)";
      case "informational":
        return "rgba(52, 152, 219, 0.2)";
      case "navigational":
        return "rgba(155, 89, 182, 0.2)";
      case "transactional":
        return "rgba(46, 204, 113, 0.2)";
      default:
        return "rgba(149, 165, 166, 0.2)";
    }
  }};

  color: ${({ intent }) => {
    switch (intent) {
      case "commercial":
        return "var(--accent-copper)";
      case "informational":
        return "#3498db";
      case "navigational":
        return "#9b59b6";
      case "transactional":
        return "#2ecc71";
      default:
        return "#95a5a6";
    }
  }};
`;

/* =======================
   Component
======================= */

const KeywordCard: React.FC<KeywordCardProps> = ({ keyword, index }) => {
  return (
    <Card
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -5 }}
    >
      <Keyword>{keyword.keyword}</Keyword>

      <MetricContainer>
        <MetricRow>
          <MetricLabel>Keyword Density</MetricLabel>
          <MetricValue>{keyword.density}%</MetricValue>
        </MetricRow>

        <DensityBar>
          <DensityFill percentage={keyword.density} />
        </DensityBar>

        <MetricRow>
          <MetricLabel>Relevance Score</MetricLabel>
          <MetricValue>{keyword.relevanceScore}/100</MetricValue>
        </MetricRow>

        <MetricRow>
          <MetricLabel>Search Volume</MetricLabel>
          <MetricValue>{keyword.searchVolume}</MetricValue>
        </MetricRow>

        <IntentTag intent={keyword.intent}>
          {keyword.intent.charAt(0).toUpperCase() +
            keyword.intent.slice(1)}{" "}
          Intent
        </IntentTag>
      </MetricContainer>
    </Card>
  );
};

export default KeywordCard;
