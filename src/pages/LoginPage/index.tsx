import { useState } from 'react';
import styled from 'styled-components';
import logo from '../../assets/image/logo.png';
import { Input, Button } from '../../components/common';
import { useLogin } from '../../service/user/hooks';
import { useAlertStore } from '../../store/alertStore';

const LoginPage = () => {
  const [userId, setUserId] = useState('');
  const { mutate: login } = useLogin();
  const { showAlert } = useAlertStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!userId.trim()) {
      showAlert('이메일을 입력해주세요.');
      return;
    }

    login({ email: userId });
  };

  return (
    <Wrpaper>
      <Container>
        <img src={logo} alt="logo" className="logo" />
        <Title>반갑습니다.</Title>
        <Subtitle>로그인 정보를 입력해주세요.</Subtitle>
      </Container>
      <SigninContainer>
        <form onSubmit={handleSubmit}>
          <Input
            label="이메일 주소를 입력해주세요."
            type="text"
            placeholder="test@test.com"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
          <Button type="submit">로그인하기</Button>
        </form>
      </SigninContainer>
    </Wrpaper>
  );
};

const Wrpaper = styled.div`
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 48px;
`;

const Container = styled.div`
  width: 560px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 24px;
`;

const Title = styled.h1`
  font-size: 48px;
  font-weight: 700;
`;

const Subtitle = styled.p`
  font-size: 32px;
  font-weight: 500;
  color: #646f7c;
`;

const SigninContainer = styled.div`
  width: 560px;

  form {
    padding: 24px 32px;
    display: flex;
    flex-direction: column;
    width: 100%;
    background-color: #f7f8f9;
  }
`;

export default LoginPage;
