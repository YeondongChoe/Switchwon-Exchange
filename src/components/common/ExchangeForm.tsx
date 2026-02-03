import { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { Button } from './Button';
import { useAlertStore } from '../../store/alertStore';
import USA from '../../assets/image/USA_Flag.png';
import JPY from '../../assets/image/JPY_Flag.png';
import ArrowCircle from '../../assets/image/Arrow.png';
import { useGetQuote, useCreateOrder } from '../../service/orders/hooks';
import { useExchangeRates } from '../../service/exchange-rates/hooks';
import { ExchangeRate } from '../../types/serverType';

const currencies = [
  { value: 'USD', label: '미국 USD', displayLabel: 'USD 환전하기', flag: USA },
  { value: 'JPY', label: '일본 JPY', displayLabel: 'JPY 환전하기', flag: JPY },
];

interface ExchangeFormProps {
  exchangeRates: ExchangeRate[];
}

export const ExchangeForm = ({ exchangeRates }: ExchangeFormProps) => {
  const [currency, setCurrency] = useState('USD');
  const [amount, setAmount] = useState('');
  const [receivedAmount, setReceivedAmount] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [transactionType, setTransactionType] = useState<'buy' | 'sell'>('buy');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { showAlert } = useAlertStore();
  const { refetch: refetchExchangeRates } = useExchangeRates();
  const selectedCurrency = currencies.find((c) => c.value === currency);

  const { data: quoteData } = useGetQuote(
    {
      fromCurrency:
        transactionType === 'buy' ? 'KRW' : selectedCurrency?.value || 'USD',
      toCurrency:
        transactionType === 'buy' ? selectedCurrency?.value || 'USD' : 'KRW',
      forexAmount: Number(amount) || 0,
    },
    !!amount && Number(amount) > 0 // amount가 있을 때만 쿼리 실행
  );

  const { mutate: createOrder } = useCreateOrder();

  useEffect(() => {
    if (quoteData?.data?.krwAmount) {
      setReceivedAmount(Number(quoteData.data.krwAmount).toLocaleString());
    }
  }, [quoteData]);

  useEffect(() => {
    setAmount('');
    setReceivedAmount('');
  }, [currency]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!amount) {
      showAlert('금액을 입력해주세요.');
      return;
    }

    const currentExchangeRate = exchangeRates.find(
      (rate) => rate.currency === selectedCurrency?.value
    );

    if (!currentExchangeRate) {
      showAlert('환율 정보를 찾을 수 없습니다.');
      return;
    }

    createOrder(
      {
        exchangeRateId: currentExchangeRate.exchangeRateId,
        fromCurrency:
          transactionType === 'buy' ? 'KRW' : selectedCurrency?.value || 'USD',
        toCurrency:
          transactionType === 'buy' ? selectedCurrency?.value || 'USD' : 'KRW',
        forexAmount: Number(amount),
      },
      {
        onSuccess: (data) => {
          showAlert('환전이 완료되었습니다.');
          setAmount('');
          setReceivedAmount('');
        },
        onError: (error: any) => {
          const errorCode = error.response?.data?.code;
          if (errorCode === 'EXCHANGE_RATE_MISMATCH') {
            showAlert('최신 환율이 변동되었습니다');
            // 최신 환율 다시 불러오기
            refetchExchangeRates();
          } else {
            showAlert(error.response?.data?.message);
          }
        },
      }
    );
  };

  const handleCurrencySelect = (value: string) => {
    setCurrency(value);
    setIsDropdownOpen(false);
  };

  return (
    <FormWrapper>
      <FormContainer onSubmit={handleSubmit}>
        <CurrencySelector ref={dropdownRef}>
          <CustomSelect onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
            <SelectedOption>
              <FlagImage
                src={selectedCurrency?.flag}
                alt={selectedCurrency?.value}
              />
              <span>{selectedCurrency?.displayLabel}</span>
            </SelectedOption>
            <Arrow isOpen={isDropdownOpen}>▼</Arrow>
            {isDropdownOpen && (
              <DropdownMenu>
                {currencies.map((curr) => (
                  <DropdownItem
                    key={curr.value}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCurrencySelect(curr.value);
                    }}
                  >
                    <FlagImage src={curr.flag} alt={curr.value} />
                    <span>{curr.label}</span>
                  </DropdownItem>
                ))}
              </DropdownMenu>
            )}
          </CustomSelect>
        </CurrencySelector>

        <ActionButtons>
          <ActionButton
            active={transactionType === 'buy'}
            transactionType="buy"
            onClick={() => setTransactionType('buy')}
            type="button"
          >
            살래요
          </ActionButton>
          <ActionButton
            active={transactionType === 'sell'}
            transactionType="sell"
            onClick={() => setTransactionType('sell')}
            type="button"
          >
            팔래요
          </ActionButton>
        </ActionButtons>

        <InputSection>
          <Label>{transactionType === 'buy' ? '매수 금액' : '매도 금액'}</Label>
          <InputWithUnit transactionType={transactionType}>
            <StyledInput
              type="text"
              placeholder="0"
              value={amount}
              transactionType={transactionType}
              onChange={(e) => {
                let value = e.target.value;
                // 숫자와 소수점만 허용 (소수점 최대 2자리)
                if (value !== '' && !/^\d*\.?\d{0,2}$/.test(value)) {
                  return;
                }
                // 첫 자리가 0이고 두 번째 문자가 숫자면 0 제거
                if (/^0\d/.test(value)) {
                  value = value.substring(1);
                }
                setAmount(value);
              }}
            />
            <Unit>
              {currency === 'USD'
                ? transactionType === 'buy'
                  ? '달러 사기'
                  : '달러 팔기'
                : transactionType === 'buy'
                  ? '엔화 사기'
                  : '엔화 팔기'}
            </Unit>
          </InputWithUnit>
        </InputSection>

        <ExchangeIcon>
          <img src={ArrowCircle} alt="Exchange Arrow" />
        </ExchangeIcon>

        <InputSection>
          <Label>필요 원화</Label>
          <ResultBox>
            <Amount>{receivedAmount}</Amount>
            <RequiredText transactionType={transactionType}>
              {transactionType === 'buy' ? '원 필요해요' : '원 받을 수 있어요'}
            </RequiredText>
          </ResultBox>
        </InputSection>

        <Divider />

        <RateInfo>
          <span>적용 환율</span>
          <span>
            1 {currency} ={' '}
            {quoteData?.data?.appliedRate
              ? Number(quoteData.data.appliedRate).toLocaleString()
              : '-'}{' '}
            원
          </span>
        </RateInfo>

        <Button type="submit">환전하기</Button>
      </FormContainer>
    </FormWrapper>
  );
};

const FormWrapper = styled.div`
  min-width: 628px;
  flex: 1;
`;

const FormContainer = styled.form`
  width: 100%;
  padding: 24px 32px;
  background-color: #f7f8f9;
  border-radius: 12px;
  border: 1px solid #e0e0e0;
`;

const CurrencySelector = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  position: relative;
`;

const CustomSelect = styled.div`
  flex: 1;
  position: relative;
  cursor: pointer;
`;

const SelectedOption = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  background-color: white;
`;

const FlagImage = styled.img`
  width: 24px;
  height: 24px;
  object-fit: cover;
  border-radius: 50%;
`;

const Arrow = styled.span<{ isOpen: boolean }>`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%)
    ${(props) => (props.isOpen ? 'rotate(180deg)' : 'rotate(0)')};
  transition: transform 0.2s;
  font-size: 12px;
  color: #666;
`;

const DropdownMenu = styled.div`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  background-color: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  z-index: 10;
  overflow: hidden;
`;

const DropdownItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f7f8f9;
  }

  span {
    font-size: 16px;
    font-weight: 600;
  }
`;

const ActionButtons = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  background-color: white;
  border: 1px solid #d0d6db;
  border-radius: 16px;
  height: 83px;
  gap: 12px;
  padding: 12px;
`;

const ActionButton = styled.button<{
  active?: boolean;
  transactionType: 'buy' | 'sell';
}>`
  flex: 1;
  padding: 12px;
  border: none;
  height: 59px;
  border-radius: 16px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  background-color: ${(props) => {
    if (props.active) {
      return props.transactionType === 'buy' ? '#FE5050' : '#3479EB';
    }
    return 'white';
  }};
  color: ${(props) => {
    if (props.active) {
      return 'white';
    }
    return props.transactionType === 'buy' ? '#FE5050' : '#3479EB';
  }};

  &:focus,
  &:active {
    outline: none;
  }
`;

const InputSection = styled.div``;

const Label = styled.label`
  display: block;
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
`;

const InputWithUnit = styled.div<{ transactionType: 'buy' | 'sell' }>`
  padding: 24px;
  border: 1px solid #374553;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  background-color: white;

  &:focus-within {
    border-color: ${(props) =>
      props.transactionType === 'buy' ? '#FE5050' : '#3479EB'};
  }
`;

const StyledInput = styled.input<{ transactionType: 'buy' | 'sell' }>`
  border: none;
  font-size: 18px;
  font-weight: 700;
  color: #1a1a1a;
  background: transparent;
  text-align: right;
  flex: 1;
  min-width: 50px;

  &:focus {
    outline: none;
  }
`;

const Unit = styled.span`
  font-size: 14px;
  color: #999;
  font-weight: 600;
  white-space: nowrap;
`;

const ExchangeIcon = styled.div`
  text-align: center;
  margin: 16px 0;
`;

const ResultBox = styled.div`
  padding: 24px;
  border: 1px solid #acb4bb;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
`;

const Amount = styled.span`
  font-size: 18px;
  font-weight: 700;
  color: #1a1a1a;
`;

const RequiredText = styled.span<{ transactionType: 'buy' | 'sell' }>`
  font-size: 14px;
  color: ${(props) =>
    props.transactionType === 'buy' ? '#FE5050' : '#3479EB'};
  font-weight: 600;
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid #c5c8ce;
  margin: 128px 0 32px 0;
`;

const RateInfo = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 20px;
  font-weight: 500;
  color: #646f7c;
  margin-bottom: 32px;
`;
