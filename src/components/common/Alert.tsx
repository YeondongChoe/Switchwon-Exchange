import styled from 'styled-components';
import { Button } from './Button';

interface AlertProps {
  message: string;
  onClose: () => void;
}

export const Alert = ({ message, onClose }: AlertProps) => {
  return (
    <Overlay onClick={onClose}>
      <AlertBox onClick={(e) => e.stopPropagation()}>
        <Message>{message}</Message>
        <Button onClick={onClose}>확인</Button>
      </AlertBox>
    </Overlay>
  );
};

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const AlertBox = styled.div`
  background-color: white;
  border-radius: 16px;
  padding: 32px;
  min-width: 400px;
  max-width: 500px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Message = styled.p`
  font-size: 16px;
  font-weight: 500;
  color: #28323c;
  line-height: 1.5;
  text-align: center;
  white-space: pre-line;
`;
