import { calculateRewardPoints } from "../../utils/rewardCalculator";
import { Wrapper } from "./transactions.styles";
import PropTypes from "prop-types";

const Transactions = ({ data }) => {
  if (!data.length) return <p>No transactions</p>;

  return (
    <Wrapper>
      <table>
        <thead>
          <tr>
            <th>Txn ID</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Reward</th>
          </tr>
        </thead>
        <tbody>
          {data.map(tx => (
            <tr key={tx.transactionId}>
              <td>{tx.transactionId}</td>
              <td>${tx.amount}</td>
              <td>{tx.date}</td>
              <td>{calculateRewardPoints(tx.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Wrapper>
  );
};

Transactions.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      transactionId: PropTypes.string,
      amount: PropTypes.number,
      date: PropTypes.string
    })
  ).isRequired
};

export default Transactions;