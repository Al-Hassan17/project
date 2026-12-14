import { useState } from "react";

import PayNowDrawer from "../data/paynowdrawer"; // adjust path if needed

export default function ParentPortal() {
  const [isPayOpen, setIsPayOpen] = useState(false);
  const [selectedFee, setSelectedFee] = useState({
    title: "Term 2 Tuition Fee",
    amount: "₦85,000",
  });

  const openPayment = (title, amount) => {
    setSelectedFee({ title, amount });
    setIsPayOpen(true);
  };

  return (
    <div className=" space-y-4">
      {/* Parent Portal Navbar */}
      

      <h1 className="text-2xl font-bold">Parent Portal</h1>

      {/* Keep your existing page sections/cards here */}
      <button
        type="button"
        onClick={() => openPayment("Term 2 Tuition Fee", "₦85,000")}
        className="rounded-lg bg-blue-600 mt-100  px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
      >
        Pay Now
      </button>

      {/* Simulated Payment Drawer */}
      <PayNowDrawer
        isOpen={isPayOpen}
        onClose={() => setIsPayOpen(false)}
        feeItem={selectedFee}
      />
    </div>
  );
}