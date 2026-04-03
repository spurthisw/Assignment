
import { useContext, useEffect, useState } from "react";
import { RewardContext } from "../../context/rewardContext";
import { calculateRewardPoints } from "../../utils/rewardCalculator";
import { YEARS, MONTHS } from "../../utils/constants";
import Transactions from "../Transactions/transactions";
import { Wrapper } from "./customerDetails.styles";
import PropTypes from "prop-types";


function getLastThreeMonthYearPairsFromData(transactions) {
  if (!transactions.length) return [];


  const pairs = transactions
    .map((t) => {
      const d = new Date(t.date);
      return { month: d.getMonth(), year: d.getFullYear() };
    })
    .sort((a, b) => (b.year - a.year) || (b.month - a.month));

  // unique by `${year}-${month}`
  const seen = new Set();
  const unique = [];
  for (const p of pairs) {
    const k = `${p.year}-${p.month}`;
    if (!seen.has(k)) {
      seen.add(k);
      unique.push(p);
    }
    if (unique.length >= 3) break;
  }

  // return oldest -> latest
  return unique.reverse();
}

function getPreviousNMonthYearPairs(month, year, n) {
  const res = [];
  let m = month;
  let y = year;
  // build from oldest to newest
  for (let i = n - 1; i >= 0; i--) {
    const cur = new Date(y, m - i, 1);
    res.push({ month: cur.getMonth(), year: cur.getFullYear() });
  }
  return res;
}

const CustomerDetails = ({ customerId }) => {
  const { data } = useContext(RewardContext);

  // All customer records
  const customerTx = data.filter((t) => t.customerId === customerId);

  // Auto detect latest year and month in data
  let detectedYear = 2025;
  let detectedMonth = null;
  if (customerTx.length > 0) {
    const latest = new Date(Math.max(...customerTx.map((t) => new Date(t.date).getTime())));
    detectedYear = latest.getFullYear();
    detectedMonth = latest.getMonth();
  }

  const [selectedYear, setSelectedYear] = useState(detectedYear);
  const [selectedMonth, setSelectedMonth] = useState(detectedMonth);

  
  useEffect(() => {
    if (customerTx.length > 0 && selectedYear !== detectedYear) {
      setSelectedYear(detectedYear);
    }
    
    if (detectedMonth !== null && selectedMonth === null) {
      setSelectedMonth(detectedMonth);
    }
  }, [detectedYear, detectedMonth, customerTx.length]);

  // Build month/year pairs to show (selected month + previous 2 months cross-year)
  const defaultPairs = getLastThreeMonthYearPairsFromData(customerTx);

  // Exclude the selected month: show the 3 months immediately BEFORE the selected month
  const effectivePairs =
    selectedMonth !== null
      ? getPreviousNMonthYearPairs(selectedMonth - 1, selectedYear, 3)
      : defaultPairs;

  // Calculate rewards for the month/year pairs
  const monthlyRewards = {};
  const pairKeys = new Set(effectivePairs.map((p) => `${p.year}-${p.month}`));

  customerTx.forEach((tx) => {
    const d = new Date(tx.date);
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    if (pairKeys.has(key)) {
      monthlyRewards[key] = (monthlyRewards[key] || 0) + calculateRewardPoints(tx.amount);
    }
  });

  const total = Object.values(monthlyRewards).reduce((a, b) => a + b, 0);

  const monthTransactions = customerTx.filter((tx) => {
    const d = new Date(tx.date);
    return pairKeys.has(`${d.getFullYear()}-${d.getMonth()}`);
  });

  return (
    <Wrapper>
      <h3>Customer {customerId} Rewards</h3>

      {/* Filters */}
      <div className="filters">
        <select
          value={selectedMonth !== null ? selectedMonth : ""}
          onChange={(e) => setSelectedMonth(Number(e.target.value))}
        >
          <option value="" disabled>
            Select month
          </option>
          {MONTHS.map((m, idx) => (
            <option key={idx} value={idx}>
              {m}
            </option>
          ))}
        </select>

        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(Number(e.target.value))}
        >
          {YEARS.map((year) => (
            <option key={year}>{year}</option>
          ))}
        </select>
      </div>

      <h4>Total Reward Points: {total}</h4>

      <h4>Rewards (Selected + previous 2 months):</h4>
      {effectivePairs.length === 0 && <p>No data for selected months.</p>}

      {effectivePairs.map((p) => {
        const key = `${p.year}-${p.month}`;
        return (
          <p key={key}>
            {MONTHS[p.month]} {p.year}: {monthlyRewards[key] || 0} points
          </p>
        );
      })}

      {/* Transactions */}
      <Transactions data={monthTransactions} />
    </Wrapper>
  );
};

CustomerDetails.propTypes = {
  customerId: PropTypes.number.isRequired,
};

export default CustomerDetails;