import styled from 'styled-components';
import { ExchangeForm, RateCard } from '../../components/common';
import { useWallets } from '../../service/wallet/hooks';
import { useExchangeRates } from '../../service/exchange-rates/hooks';

const ExchangePage = () => {
  const { data, isLoading } = useWallets();
  const { data: exchangeRates } = useExchangeRates();

  if (isLoading || !data || !exchangeRates) {
    return null;
  }
  return (
    <PageWrapper>
      <SectionTitle>환율 정보</SectionTitle>
      <Subtitle>실시간 환율을 확인하고 간편하게 환전하세요.</Subtitle>
      <BodySection>
        <LeftSection>
          <RateCards>
            {exchangeRates.data.map((rate) => (
              <RateCard
                key={rate.exchangeRateId}
                currency={rate.currency}
                currencyLabel={
                  rate.currency === 'USD' ? '미국 달러' : '일본 엔화'
                }
                rate={`${rate.rate} KRW`}
                change={rate.changePercentage}
                isPositive={rate.changePercentage > 0}
              ></RateCard>
            ))}
          </RateCards>
          <WalletSection>
            <WalletTitle>내 지갑</WalletTitle>
            <WalletList>
              {data.data.wallets.map((wallet) => (
                <WalletItem key={wallet.currency}>
                  <Currency>{wallet.currency}</Currency>
                  <Amount>
                    {wallet.currency === 'KRW' &&
                      `₩ ${Number(wallet.balance).toLocaleString()}`}
                    {wallet.currency === 'USD' &&
                      `$ ${Number(wallet.balance).toLocaleString()}`}
                    {wallet.currency === 'JPY' &&
                      `¥ ${Number(wallet.balance).toLocaleString()}`}
                  </Amount>
                </WalletItem>
              ))}
            </WalletList>
            <TotalBalance>
              <span>총 보유 자산</span>
              <TotalAmount>
                ₩ {Number(data.data.totalKrwBalance).toLocaleString()}
              </TotalAmount>
            </TotalBalance>
          </WalletSection>
        </LeftSection>

        <ExchangeForm exchangeRates={exchangeRates.data} />
      </BodySection>
    </PageWrapper>
  );
};

const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding: 40px 80px;
  width: 100%;
`;

const SectionTitle = styled.h2`
  font-size: 40px;
  font-weight: 700;
  color: #28323c;
  margin-bottom: 8px;
`;

const Subtitle = styled.p`
  font-size: 14px;
  color: #666;
  margin-bottom: 40px;
`;

const BodySection = styled.div`
  display: flex;
  gap: 24px;
`;

const LeftSection = styled.div`
  min-width: 628px;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const RateCards = styled.div`
  width: 100%;
  display: flex;
  gap: 20px;
`;

const WalletSection = styled.div`
  display: flex;
  flex-direction: column;
  background-color: #f7f8f9;
  padding: 24px 32px;
  border-radius: 12px;
  border: 1px solid #d0d6db;
  height: 100%;
`;

const WalletTitle = styled.h2`
  font-size: 24px;
  font-weight: 800;
  color: #28323c;
  margin-bottom: 32px;
`;

const WalletList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const WalletItem = styled.div`
  display: flex;
  justify-content: space-between;
`;

const Currency = styled.span`
  font-size: 20px;
  font-weight: 500;
  color: #646f7c;
`;

const Amount = styled.span`
  font-size: 20px;
  font-weight: 600;
  color: #646f7c;
`;

const TotalBalance = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid #c5c8ce;
  font-size: 20px;
  font-weight: 500;
  color: #646f7c;
`;

const TotalAmount = styled.span`
  font-size: 20px;
  font-weight: 700;
  color: #3479eb;
`;

export default ExchangePage;
