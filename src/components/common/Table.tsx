import styled from 'styled-components';
import { OrderList } from '../../types/serverType';

interface Column {
  key: string;
  label: string;
  width?: string;
  align?: 'left' | 'center' | 'right';
  render?: (value: string | number, row: OrderList) => React.ReactNode;
}

interface TableProps {
  columns: Column[];
  data: OrderList[];
  emptyMessage?: string;
}

export const Table = ({
  columns,
  data,
  emptyMessage = '데이터가 없습니다.',
}: TableProps) => {
  return (
    <TableWrapper>
      <TableContainer>
        <TableHeader>
          {columns.map((column) => (
            <HeaderCell
              key={column.key}
              width={column.width}
              align={column.align}
            >
              {column.label}
            </HeaderCell>
          ))}
        </TableHeader>
        <TableBody>
          {data.length === 0 ? (
            <EmptyRow>
              <EmptyCell colSpan={columns.length}>{emptyMessage}</EmptyCell>
            </EmptyRow>
          ) : (
            data.map((row, rowIndex) => (
              <TableRow key={rowIndex}>
                {columns.map((column) => (
                  <TableCell
                    key={column.key}
                    width={column.width}
                    align={column.align}
                  >
                    {column.render
                      ? column.render(row[column.key], row)
                      : row[column.key]}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </TableContainer>
    </TableWrapper>
  );
};

const TableWrapper = styled.div`
  width: 100%;
  border-radius: 12px;
  padding-top: 16px;
  overflow: hidden;
  border: 1px solid #d0d6db;
`;

const TableContainer = styled.div`
  width: 100%;
  background-color: white;
  border-top: 1px solid #d0d6db;
`;

const TableHeader = styled.div`
  display: flex;
  background-color: white;
  border-bottom: 1px solid #d0d6db;
  padding: 14px 16px;
`;

const HeaderCell = styled.div<{
  width?: string;
  align?: 'left' | 'center' | 'right';
}>`
  flex: ${(props) => (props.width ? 'none' : '1')};
  width: ${(props) => props.width || 'auto'};
  font-size: 14px;
  font-weight: 400;
  padding: 0 10px;
  color: #646f7c;
  text-align: ${(props) => props.align || 'center'};
`;

const TableBody = styled.div`
  display: flex;
  flex-direction: column;
`;

const TableRow = styled.div`
  display: flex;
  padding: 14px 16px;
  background-color: white;
`;

const TableCell = styled.div<{
  width?: string;
  align?: 'left' | 'center' | 'right';
}>`
  flex: ${(props) => (props.width ? 'none' : '1')};
  width: ${(props) => props.width || 'auto'};
  font-size: 14px;
  font-weight: 400;
  padding: 0 10px;
  color: #4a5568;
  text-align: ${(props) => props.align || 'center'};
  display: flex;
  align-items: center;
  justify-content: ${(props) => {
    if (props.align === 'left') return 'flex-start';
    if (props.align === 'right') return 'flex-end';
    return 'center';
  }};
`;

const EmptyRow = styled.div`
  padding: 60px 24px;
  text-align: center;
`;

const EmptyCell = styled.div<{ colSpan: number }>`
  text-align: center;
  color: #999;
  font-size: 14px;
`;
