export const fetchTransactionData = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("/data/transactions.json")
        .then((response) => {
          if (!response.ok) throw new Error("Network error");
          return response.json();
        })
        .then((data) => resolve(data))
        .catch((err) => reject(err));
    }, 1000);
  });
};