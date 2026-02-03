import styled from 'styled-components';

interface RateCardProps {
  currency: string;
  currencyLabel: string;
  rate: string;
  change: number;
  isPositive?: boolean;
}

export const RateCard = ({
  currency,
  currencyLabel,
  rate,
  change,
  isPositive,
}: RateCardProps) => {
  return (
    <Card>
      <CurrencyInfo>
        <CurrencyName>{currency}</CurrencyName>
        <ChangeLabel>{currencyLabel}</ChangeLabel>
      </CurrencyInfo>
      <RateValue>
        <Rate>{rate}</Rate>
        <Change positive={isPositive}>
          {isPositive ? '▲' : '▼'} {change}
        </Change>
      </RateValue>
    </Card>
  );
};

const Card = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 24px 32px;
  border: 1px solid #d0d6db;
  border-radius: 12px;
`;

const CurrencyInfo = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
`;

const CurrencyName = styled.h4`
  font-weight: 600;
  color: #646f7c;
`;

const ChangeLabel = styled.h5`
  color: #646f7c;
`;

const RateValue = styled.div``;

const Rate = styled.h3`
  font-weight: 700;
  color: #28323c;
  margin-bottom: 4px;
`;

const Change = styled.div<{ positive?: boolean }>`
  font-size: 16px;
  color: ${(props) => (props.positive ? '#FE5050' : '#3B6EFF')};
  font-weight: 400;
`;
