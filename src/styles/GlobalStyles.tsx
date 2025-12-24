// src/styles/GlobalStyles.jsx
import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  :root {
    --primary-bg: #0a0a0f;
    --secondary-bg: #14141a;
    --card-bg: rgba(30, 30, 38, 0.7);
    --primary-text: #f5f5f7;
    --secondary-text: #a5a5ab;
    --accent-copper: #b87333;
    --accent-copper-light: #d4a76a;
    --accent-copper-dark: #8b5a2b;
    --glass-border: rgba(255, 255, 255, 0.1);
    --glass-shadow: rgba(0, 0, 0, 0.3);
    --success: #4caf50;
    --error: #f44336;
    --gradient-1: linear-gradient(135deg, #1a1a24 0%, #0a0a0f 100%);
    --gradient-2: linear-gradient(135deg, #b87333 0%, #d4a76a 100%);
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Inter Tight', sans-serif;
    background-color: var(--primary-bg);
    color: var(--primary-text);
    line-height: 1.6;
    overflow-x: hidden;
  }

  a {
    color: var(--accent-copper);
    text-decoration: none;
    transition: color 0.3s ease;
  }

  a:hover {
    color: var(--accent-copper-light);
  }

  button {
    font-family: 'Inter Tight', sans-serif;
    cursor: pointer;
    border: none;
    outline: none;
  }

  input, select, textarea {
    font-family: 'Inter Tight', sans-serif;
  }

  .container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
  }

  .glass {
    background: var(--card-bg);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-radius: 16px;
    border: 1px solid var(--glass-border);
    box-shadow: 0 8px 32px 0 var(--glass-shadow);
  }

  .neumorphic {
    background: var(--secondary-bg);
    border-radius: 16px;
    box-shadow: 8px 8px 16px #050507, -8px -8px 16px #1f1f27;
  }

  .skeleton {
    background: linear-gradient(90deg, #1a1a24 25%, #262630 50%, #1a1a24 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
  }

  @keyframes loading {
    0% {
      background-position: 200% 0;
    }
    100% {
      background-position: -200% 0;
    }
  }

  .focus-glow:focus {
    box-shadow: 0 0 0 2px var(--accent-copper), 0 0 10px rgba(184, 115, 51, 0.5);
  }

  .fade-in {
    animation: fadeIn 0.5s ease-in-out;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .slide-up {
    animation: slideUp 0.5s ease-out;
  }

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .hover-lift {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  .hover-lift:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.4);
  }
`;