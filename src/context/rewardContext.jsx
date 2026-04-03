import { createContext, useState, useEffect } from "react";
import { fetchTransactionData } from "../utils/api";
import logger from "../logger";

export const RewardContext = createContext();

export const RewardProvider = ({ children }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    logger.info("Fetching transaction data...");
    fetchTransactionData()
      .then((res) => {
        logger.info("Data fetched successfully!");
        setData(res);
      })
      .catch((err) => {
        logger.error("Error loading data:", err);
        setError("Failed to load data");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <RewardContext.Provider value={{ data, loading, error }}>
      {children}
    </RewardContext.Provider>
  );
};