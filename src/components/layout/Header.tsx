import styled from 'styled-components';
import { useNavigate, useLocation } from 'react-router-dom';
import logo from '../../assets/image/logo.png';

export const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <HeaderWrapper>
      <LeftSection>
        <Logo src={logo} alt="Exchange app" />
        <AppName>Exchange app</AppName>
      </LeftSection>
      <RightSection>
        <NavButton
          onClick={() => navigate('/exchange')}
          $isActive={location.pathname === '/exchange'}
        >
          환전 하기
        </NavButton>
        <NavButton
          onClick={() => navigate('/history')}
          $isActive={location.pathname === '/history'}
        >
          환전 내역
        </NavButton>
        <LogoutButton onClick={handleLogout}>Log out</LogoutButton>
      </RightSection>
    </HeaderWrapper>
  );
};

const HeaderWrapper = styled.header`
  width: 100%;
  height: 64px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 40px;
  background-color: #ffffff;
  border-bottom: 1px solid #e0e0e0;
`;

const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Logo = styled.img`
  width: 24px;
  height: 24px;
`;

const AppName = styled.h1`
  font-size: 24px;
  font-weight: 700;
  color: #000000;
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const NavButton = styled.button<{ $isActive?: boolean }>`
  background: none;
  border: none;
  font-size: 20px;
  font-weight: 500;
  color: ${(props) => (props.$isActive ? '#36414c' : '#8899aa')};
  cursor: pointer;
  padding: 8px 12px;
  border: none;

  &:focus,
  &:active {
    outline: none;
  }

  &:hover {
    color: #007bff;
  }
`;

const LogoutButton = styled.button`
  background-color: #3479eb;
  color: white;
  border: none;
  border-radius: 12px;
  padding: 8px 12px;
  font-size: 20px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background-color: #316cca;
  }
`;
