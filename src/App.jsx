import { useState, useEffect } from "react";
import InputBox from "./component/InputBox";
import useCurrencyinfo from "./hooks/useCurrencyinfo";

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyinfo(from);
  const options = Object.keys(currencyInfo);

  // Auto convert whenever amount/from/to changes
  useEffect(() => {
    if (currencyInfo[to]) {
      setConvertedAmount(amount * currencyInfo[to]);
    }
  }, [amount, from, to, currencyInfo]);

  return (
    <div className="w-full h-screen flex justify-center items-center bg-gray-900">
      <div className="w-full max-w-md p-6 bg-white rounded-xl shadow-lg">
        <InputBox
          label="From"
          amount={amount}
          setAmount={setAmount}
          currencySelected={from}
          setCurrencySelected={setFrom}
          currencyOptions={options}
        />

        <div className="my-4" />

        <InputBox
          label="To"
          amount={convertedAmount}
          currencySelected={to}
          setCurrencySelected={setTo}
          currencyOptions={options}
          disableAmount={true}
        />
      </div>
    </div>
  );
}

export default App;