import { useState, useMemo } from 'react';
import styled from 'styled-components';
import { Table } from '../../components/common/Table';
import { Pagination } from '../../components/common/Pagination';
import { historyColumns } from './static';
import { useOrders } from '../../service/orders/hooks';

const ITEMS_PER_PAGE = 10;

const HistoryPage = () => {
  const { data, isLoading } = useOrders();
  const [currentPage, setCurrentPage] = useState(1);

  // 전체 데이터에서 현재 페이지에 해당하는 데이터만 추출
  const { paginatedData, totalPages } = useMemo(() => {
    if (!data?.data) {
      return { paginatedData: [], totalPages: 0 };
    }

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    const paginatedData = data.data.slice(startIndex, endIndex);
    const totalPages = Math.ceil(data.data.length / ITEMS_PER_PAGE);

    return { paginatedData, totalPages };
  }, [data, currentPage]);

  if (isLoading) {
    return null;
  }

  return (
    <PageWrapper>
      <SectionTitle>환전 내역</SectionTitle>
      <Subtitle>환전 내역을 확인하실 수 있어요.</Subtitle>

      <Table
        columns={historyColumns}
        data={paginatedData}
        emptyMessage="환전 내역이 없습니다."
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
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

export default HistoryPage;
