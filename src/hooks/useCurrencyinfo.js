import { useState, useEffect } from "react";

function useCurrencyinfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    if (!currency) return;

    fetch(`https://open.er-api.com/v6/latest/${currency.toUpperCase()}`)
      .then((res) => res.json())
      .then((res) => {
        if (res.result === "success") {
          setData(res.rates);
        } else {
          setData({});
        }
      })
      .catch((error) => {
        console.error("Fetch error:", error);
        setData({});
      });
  }, [currency]);

  return data;
}

export default useCurrencyinfo;
