import styled from "styled-components";

export const Wrapper = styled.div`
  width: 100%;
  overflow-x: auto;

  table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 10px;
    background: white;
    border-radius: 8px;
    overflow: hidden;
  }

  th, td {
    padding: 12px;
    border-bottom: 1px solid #eee;
    text-align: center;
  }

  th {
    background: #0077ff;
    color: white;
    font-weight: 600;
  }

  tr:hover {
    background: #f3f7ff;
  }

  td {
    font-size: 14px;
  }
`;