import styled from 'styled-components';

interface InputProps {
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
}

export const Input = ({
  type = 'text',
  placeholder,
  value,
  onChange,
  label,
}: InputProps) => {
  return (
    <InputWrapper>
      {label && <Label>{label}</Label>}
      <StyledInput
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </InputWrapper>
  );
};

const InputWrapper = styled.div`
  width: 100%;
`;

const Label = styled.label`
  display: block;
  font-size: 20px;
  color: #646f7c;
  text-align: left;
  margin-bottom: 12px;
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 24px;
  border: 1px solid #374553;
  border-radius: 12px;
  font-size: 20px;
  margin-bottom: 32px;
  box-sizing: border-box;
  color: #646f7c;

  &::placeholder {
    color: #646f7c;
  }

  &:focus {
    outline: none;
    border-color: #1b2334;
  }
`;
