import styled from "styled-components";

export const Wrapper = styled.div`
  width: 250px;
  display: flex;
  flex-direction: column;
  gap: 15px;

  h3 {
    text-align: center;
  }

  button {
    padding: 10px;
    background: #0077ff;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 14px;
  }

  button:hover {
    background: #005fcc;
  }

  .pagination {
    display: flex;
    justify-content: space-between;
    margin-top: 10px;
  }

  .pagination button {
    flex: 1;
    margin: 0 4px;
    background: #444;
    color: #fff;
  }

  .pagination button:hover {
    background: #333;
  }

  .pagination button:disabled {
    background: #999;
    cursor: not-allowed;
  }
`;