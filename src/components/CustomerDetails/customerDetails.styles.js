import styled from "styled-components";

export const Wrapper = styled.div`
  flex: 1;
  padding: 20px;
  background: #f7f9fc;
  border-radius: 10px;
  box-shadow: 0 0 10px #e5e5e5;
  display: flex;
  flex-direction: column;
  gap: 20px;

  h3 {
    margin: 0;
  }

  .filters {
    display: flex;
    gap: 15px;
  }

  select {
    padding: 8px 12px;
    border-radius: 6px;
    background: white;
    border: 1px solid #ccc;
    cursor: pointer;
  }

  select:hover {
    border-color: #0077ff;
  }

  p {
    font-size: 15px;
  }

  table {
    margin-top: 10px;
  }
`;