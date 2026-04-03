
import { useContext, useState } from "react";
import { RewardContext } from "../../context/rewardContext";
import { ITEMS_PER_PAGE } from "../../utils/constants";
import { Wrapper } from "./customerList.styles";
import PropTypes from "prop-types";

const CustomerList = ({ onSelectCustomer, selectedCustomer }) => {
  const { data, loading } = useContext(RewardContext);

  if (loading) return (
    <Wrapper>
      <h3>Customers</h3>
      <p>Loading...</p>
    </Wrapper>
  );

  // Extract unique customers
  const uniqueCustomers = [...new Set(data.map((item) => item.customerId))];

  // Pagination
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(uniqueCustomers.length / ITEMS_PER_PAGE));

  const startIdx = (page - 1) * ITEMS_PER_PAGE;
  const pageCustomers = uniqueCustomers.slice(
    startIdx,
    startIdx + ITEMS_PER_PAGE
  );

  return (
    <Wrapper>
      <h3>Customers</h3>

      <ul>
        {pageCustomers.map((customerId) => (
          <li
            key={customerId}
            onClick={() => onSelectCustomer(customerId)}
            style={{
              cursor: "pointer",
              fontWeight: customerId === selectedCustomer ? "700" : "400",
              background: customerId === selectedCustomer ? "#eef" : "transparent",
              padding: "6px",
              borderRadius: "4px",
            }}
          >
            Customer {customerId}
          </li>
        ))}
      </ul>

      <p>
        Page {page} of {totalPages}
      </p>

      {totalPages > 1 && (
        <div className="page-buttons">
          {page > 1 && (
            <button onClick={() => setPage(page - 1)}>Prev</button>
          )}
          {page < totalPages && (
            <button onClick={() => setPage(page + 1)}>Next</button>
          )}
        </div>
      )}
    </Wrapper>
  );
};

CustomerList.propTypes = {
  onSelectCustomer: PropTypes.func.isRequired,
  selectedCustomer: PropTypes.number,
};

export default CustomerList;