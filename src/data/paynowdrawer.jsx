import { useState } from "react";

export default function PayNowDrawer({ isOpen, onClose, feeItem = { title: "Term 2 Tuition Fee", amount: "₦85,000" } }) {
  const [method, setMethod] = useState("card");
  const [status, setStatus] = useState("form"); // "form" | "processing" | "success"

  if (!isOpen) return null;

  const handleSimulatedPay = (e) => {
    e.preventDefault();
    setStatus("processing");

    // Simulate payment gateway delay (1.5 seconds)
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  const handleResetAndClose = () => {
    setStatus("form");
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={handleResetAndClose}
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity"
      />

      {/* Slide-over Drawer (Right Side) */}
      <aside className="fixed top-0 right-0 z-60 flex h-screen w-full max-w-md flex-col justify-between bg-white p-6 text-slate-800 shadow-2xl">
        {/* Header */}
        <div>
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                SchoolDesk Checkout
              </p>
              <h2 className="text-lg font-bold">{feeItem.title}</h2>
            </div>
            <button
              onClick={handleResetAndClose}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-500 hover:bg-slate-100 hover:text-red-500"
            >
              &times; Close
            </button>
          </div>

          {/* Amount Banner */}
          <div className="my-5 rounded-xl bg-blue-50 p-4 border border-blue-100">
            <p className="text-xs text-slate-500">Amount Due</p>
            <p className="text-2xl font-extrabold text-blue-700">{feeItem.amount}</p>
          </div>

          {/* STEP 1: Payment Form */}
          {status === "form" && (
            <form onSubmit={handleSimulatedPay} className="space-y-4">
              {/* Method Tabs */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Select Payment Method
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {["card", "transfer", "ussd"].map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => setMethod(item)}
                      className={`rounded-lg border py-2 text-xs font-semibold uppercase transition ${
                        method === item
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Card Inputs */}
              {method === "card" && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-slate-500">Card Number</label>
                    <input
                      type="text"
                      required
                      placeholder="5061 0000 0000 0000"
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-slate-500">Expiry</label>
                      <input
                        type="text"
                        required
                        placeholder="08/28"
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-500">CVV</label>
                      <input
                        type="password"
                        required
                        maxLength={3}
                        placeholder="123"
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Bank Transfer Mock */}
              {method === "transfer" && (
                <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-sm">
                  <p className="text-xs text-slate-500">Transfer exact amount to:</p>
                  <p className="mt-1 font-bold">SchoolDesk Virtual Account</p>
                  <p className="font-mono text-lg font-extrabold text-blue-600">0123456789</p>
                  <p className="text-xs text-slate-500">GTBank / Paystack-Titan (Demo)</p>
                </div>
              )}

              {/* USSD Mock */}
              {method === "ussd" && (
                <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-sm">
                  <p className="text-xs text-slate-500">Dial code on your mobile phone:</p>
                  <p className="mt-1 font-mono text-lg font-extrabold text-blue-600">
                    *737*000*9482#
                  </p>
                </div>
              )}

              <button
                type="submit"
                className="mt-4 w-full rounded-lg bg-blue-600 py-3 text-sm font-bold text-white shadow hover:bg-blue-700"
              >
                Pay {feeItem.amount} Now
              </button>
            </form>
          )}

          {/* STEP 2: Processing Spinner */}
          {status === "processing" && (
            <div className="flex flex-col items-center justify-center py-14 text-center">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
              <p className="mt-4 text-sm font-semibold text-slate-700">
                Verifying transaction...
              </p>
              <p className="text-xs text-slate-400">Please do not close this drawer</p>
            </div>
          )}

          {/* STEP 3: Mock Receipt / Confirmation */}
          {status === "success" && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-xl font-bold text-white">
                &#10003;
              </div>
              <h3 className="mt-3 text-base font-bold text-emerald-900">
                Payment Confirmed
              </h3>
              <p className="mt-1 text-xs text-emerald-700">
                Receipt Ref: <span className="font-mono font-semibold">SD-2026-8841</span>
              </p>
              <button
                onClick={handleResetAndClose}
                className="mt-5 w-full rounded-lg bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Done
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="border-t pt-3 text-center text-xs text-slate-400">
          Demo Mode &bull; No real funds are charged
        </p>
      </aside>
    </>
  );
}