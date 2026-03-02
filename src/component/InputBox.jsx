import React, { useId } from "react";

function InputBox({
  label,
  amount,
  setAmount,
  currencySelected,
  setCurrencySelected,
  currencyOptions = [],
  disableCurrency = false,
  disableAmount = false,
}) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id} className="block mb-2 font-medium">
        {label}
      </label>

      <div className="flex gap-2">
        <input
          id={id}
          type="number"
          value={amount}
          disabled={disableAmount}
          onChange={(e) =>
            setAmount && setAmount(Number(e.target.value))
          }
          className="w-full border p-2 rounded"
        />

        <select
          value={currencySelected}
          disabled={disableCurrency}
          onChange={(e) =>
            setCurrencySelected &&
            setCurrencySelected(e.target.value)
          }
          className="border p-2 rounded"
        >
          {currencyOptions.map((curr) => (
            <option key={curr} value={curr}>
              {curr}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;