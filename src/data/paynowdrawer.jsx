import { useState } from "react";

export default function PayNowDrawer({
  isOpen,
  onClose,
  feeItem = {
    title: "Term 2 Tuition Fee",
    amount: 85000,
    studentName: "mike ballack",
    studentId: "STD-2026-041",
  },
}) {
  const numericTotal =
    typeof feeItem.amount === "number"
      ? feeItem.amount
      : Number(String(feeItem.amount).replace(/[^0-9.-]+/g, "")) || 85000;

  const [paymentPlan, setPaymentPlan] = useState("full");
  const [customAmount, setCustomAmount] = useState(numericTotal);
  const [method, setMethod] = useState("card");
  const [ussdBank, setUssdBank] = useState("*737*000*9482#");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("form");
  const [receiptRef, setReceiptRef] = useState("");

  if (!isOpen) return null;

  const payableAmount =
    paymentPlan === "full" ? numericTotal : Number(customAmount) || 0;

  const formatNaira = (val) => "₦" + Number(val).toLocaleString("en-NG");

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimulatedPay = (e) => {
    e.preventDefault();
    if (payableAmount <= 0) return;

    setStatus("processing");
    const randomRef = `SD-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    setTimeout(() => {
      setReceiptRef(randomRef);
      setStatus("success");
    }, 1500);
  };

  const handleResetAndClose = () => {
    setStatus("form");
    setPaymentPlan("full");
    setCustomAmount(numericTotal);
    setCopied(false);
    onClose();
  };

  return (
    <>
      <div
        onClick={handleResetAndClose}
        className="fixed inset-0 z-50 bg-blue-950/40 backdrop-blur-sm transition-opacity"
      />

      <aside className="fixed top-0 right-0 z-50 flex h-screen w-full max-w-md flex-col justify-between overflow-y-auto bg-white p-6 text-blue-600 shadow-2xl">
        <div>
          <div className="flex items-center justify-between border-b border-blue-600/15 pb-4">
            <div>
              <p className="text-xs font-bold tracking-wider text-blue-600/70 uppercase">
                SchoolDesk Checkout
              </p>
              <h2 className="text-lg font-extrabold text-blue-600">
                {feeItem.title}
              </h2>
            </div>
            <button
              onClick={handleResetAndClose}
              className="rounded-xl border border-blue-600/20 px-3 py-1.5 text-xs font-bold text-blue-600 transition hover:bg-blue-600 hover:text-white"
            >
              &times; Close
            </button>
          </div>

          <div className="my-5 rounded-2xl bg-blue-600 p-5 text-white shadow-lg shadow-blue-600/20">
            <div className="flex items-center justify-between text-xs text-white/80">
              <span>{feeItem.studentName || "Student Account"}</span>
              <span className="font-mono font-semibold">
                {feeItem.studentId || "STD-2026-041"}
              </span>
            </div>
            <p className="mt-3 text-xs font-medium tracking-wider text-white/80 uppercase">
              Amount to Pay
            </p>
            <p className="text-3xl font-extrabold tracking-tight">
              {formatNaira(payableAmount)}
            </p>
            {paymentPlan === "part" && payableAmount < numericTotal && (
              <p className="mt-1 text-xs text-white/80">
                Remaining Balance: {formatNaira(numericTotal - payableAmount)}
              </p>
            )}
          </div>
                    {status === "form" && (
            <form onSubmit={handleSimulatedPay} className="space-y-5">
              <div>
                <label className="mb-1.5 block text-xs font-bold tracking-wider uppercase">
                  Payment Option
                </label>
                <div className="grid grid-cols-2 gap-2 rounded-xl border border-blue-600/20 bg-blue-600/5 p-1">
                  <button
                    type="button"
                    onClick={() => setPaymentPlan("full")}
                    className={`rounded-lg py-2 text-xs font-bold transition ${
                      paymentPlan === "full"
                        ? "bg-blue-600 text-white shadow-sm"
                        : "text-blue-600 hover:bg-blue-600/10"
                    }`}
                  >
                    Full ({formatNaira(numericTotal)})
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentPlan("part")}
                    className={`rounded-lg py-2 text-xs font-bold transition ${
                      paymentPlan === "part"
                        ? "bg-blue-600 text-white shadow-sm"
                        : "text-blue-600 hover:bg-blue-600/10"
                    }`}
                  >
                    Part Payment
                  </button>
                </div>

                {paymentPlan === "part" && (
                  <div className="mt-3">
                    <label className="block text-xs font-semibold text-blue-600/80">
                      Enter Custom Amount (₦)
                    </label>
                    <input
                      type="number"
                      min={1000}
                      max={numericTotal}
                      required
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      className="mt-1 w-full rounded-xl border-2 border-blue-600/20 bg-white px-3.5 py-2.5 text-sm font-bold text-blue-600 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold tracking-wider uppercase">
                  Select Payment Method
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {["card", "transfer", "ussd"].map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => {
                        setMethod(item);
                        setCopied(false);
                      }}
                      className={`rounded-xl border-2 py-2.5 text-xs font-bold uppercase transition ${
                        method === item
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-blue-600/20 bg-white text-blue-600 hover:border-blue-600"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {method === "card" && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold">Card Number</label>
                    <input
                      type="text"
                      required
                      placeholder="5061 0000 0000 0000"
                      className="mt-1 w-full rounded-xl border-2 border-blue-600/20 px-3.5 py-2.5 text-sm text-blue-600 placeholder-blue-600/40 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold">Expiry</label>
                      <input
                        type="text"
                        required
                        placeholder="08/28"
                        className="mt-1 w-full rounded-xl border-2 border-blue-600/20 px-3.5 py-2.5 text-sm text-blue-600 placeholder-blue-600/40 focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold">CVV</label>
                      <input
                        type="password"
                        required
                        maxLength={3}
                        placeholder="123"
                        className="mt-1 w-full rounded-xl border-2 border-blue-600/20 px-3.5 py-2.5 text-sm text-blue-600 placeholder-blue-600/40 focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {method === "transfer" && (
                <div className="rounded-2xl border-2 border-dashed border-blue-600/30 bg-blue-600/5 p-4 text-sm">
                  <p className="text-xs font-semibold text-blue-600/75">
                    Transfer exact amount to:
                  </p>
                  <p className="mt-1 font-bold text-blue-600">
                    SchoolDesk Virtual Account
                  </p>
                  <div className="mt-2 flex items-center justify-between rounded-xl border border-blue-600/20 bg-white px-3.5 py-2.5">
                    <span className="font-mono text-lg font-extrabold text-blue-600">
                      0123456789
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy("0123456789")}
                      className="rounded-lg bg-blue-600 px-3 py-1 text-xs font-bold text-white transition hover:bg-blue-700"
                    >
                      {copied ? "Copied!" : "Copy"}
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-blue-600/75">
                    GTBank / Paystack-Titan (Expires in 30 mins)
                  </p>
                </div>
              )}
                            {method === "ussd" && (
                <div className="rounded-2xl border-2 border-dashed border-blue-600/30 bg-blue-600/5 p-4 text-sm">
                  <label className="block text-xs font-bold text-blue-600/80">
                    Choose Your Bank
                  </label>
                  <select
                    value={ussdBank}
                    onChange={(e) => {
                      setUssdBank(e.target.value);
                      setCopied(false);
                    }}
                    className="mt-1 w-full rounded-xl border border-blue-600/20 bg-white px-3 py-2 text-xs font-bold text-blue-600 focus:border-blue-600 focus:outline-none"
                  >
                    <option value="*737*000*9482#">GTBank (*737#)</option>
                    <option value="*901*000*9482#">Access Bank (*901#)</option>
                    <option value="*966*000*9482#">Zenith Bank (*966#)</option>
                    <option value="*894*000*9482#">FirstBank (*894#)</option>
                  </select>

                  <div className="mt-3 flex items-center justify-between rounded-xl border border-blue-600/20 bg-white px-3.5 py-2.5">
                    <span className="font-mono text-base font-extrabold text-blue-600">
                      {ussdBank}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(ussdBank)}
                      className="rounded-lg bg-blue-600 px-3 py-1 text-xs font-bold text-white transition hover:bg-blue-700"
                    >
                      {copied ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="mt-2 w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700"
              >
                {method === "card"
                  ? `Pay ${formatNaira(payableAmount)} Now`
                  : `I Have Paid ${formatNaira(payableAmount)}`}
              </button>
            </form>
          )}

          {status === "processing" && (
            <div className="flex flex-col items-center justify-center py-14 text-center">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
              <p className="mt-4 text-sm font-bold text-blue-600">
                Verifying transaction...
              </p>
              <p className="text-xs text-blue-600/70">
                Please do not close this drawer
              </p>
            </div>
          )}

          {status === "success" && (
            <div className="rounded-2xl border-2 border-blue-600/20 bg-blue-600/5 p-5 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
                ✓
              </div>
              <h3 className="mt-3 text-base font-extrabold text-blue-600">
                Payment Confirmed
              </h3>
              <p className="mt-1 text-xs text-blue-600/80">
                Receipt Ref: <span className="font-mono font-bold">{receiptRef}</span>
              </p>

              <div className="mt-4 space-y-2 rounded-xl border border-blue-600/15 bg-white p-3.5 text-left text-xs">
                <div className="flex justify-between">
                  <span className="text-blue-600/70">Student:</span>
                  <span className="font-bold">
                    {feeItem.studentName || "Chinedu Okafor"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-600/70">Amount Paid:</span>
                  <span className="font-bold">{formatNaira(payableAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-600/70">Payment Method:</span>
                  <span className="font-bold uppercase">{method}</span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="rounded-xl border-2 border-blue-600 py-2.5 text-xs font-bold text-blue-600 transition hover:bg-blue-600/10"
                >
                  Print Receipt
                </button>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="rounded-xl bg-blue-600 py-2.5 text-xs font-bold text-white transition hover:bg-blue-700"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="mt-6 border-t border-blue-600/15 pt-3 text-center text-xs text-blue-600/60">
          SchoolDesk Secure Demo &bull; No real funds are charged
        </p>
      </aside>
    </>
  );
}


