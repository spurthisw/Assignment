import { useState } from "react";
import CustomerList from "./components/CustomerList/customerList";
import CustomerDetails from "./components/CustomerDetails/customerDetails.jsx";
import { RewardProvider } from "./context/rewardContext";

function App() {
  const [selectedCustomer, setSelectedCustomer] = useState(1);

  return (
    <RewardProvider>
      <div style={{ display: "flex", gap: "20px" }}>
        <CustomerList
          onSelectCustomer={setSelectedCustomer}
          selectedCustomer={selectedCustomer}
        />
        <CustomerDetails customerId={selectedCustomer} />
      </div>
    </RewardProvider>
  );
}

export default App;