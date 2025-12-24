// src/components/Header.jsx
import React from 'react';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  padding: 20px 0;
  background: var(--gradient-1);
  border-bottom: 1px solid var(--glass-border);
`;

const HeaderContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.h1`
  font-size: 1.8rem;
  font-weight: 700;
  background: var(--gradient-2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: -0.5px;
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 30px;
`;

const NavItem = styled.a`
  color: var(--secondary-text);
  font-weight: 500;
  font-size: 0.95rem;
  transition: color 0.3s ease;

  &:hover {
    color: var(--primary-text);
  }
`;

const ProfileIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--gradient-2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-text);
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.1);
  }
`;

const Header = () => {
  return (
    <HeaderContainer>
      <div className="container">
        <HeaderContent>
          <Logo>SEO Keyword Intelligence</Logo>
          <Nav>
            <NavItem href="#dashboard">Dashboard</NavItem>
            <NavItem href="#history">History</NavItem>
            <NavItem href="#settings">Settings</NavItem>
            <ProfileIcon>U</ProfileIcon>
          </Nav>
        </HeaderContent>
      </div>
    </HeaderContainer>
  );
};

export default Header;