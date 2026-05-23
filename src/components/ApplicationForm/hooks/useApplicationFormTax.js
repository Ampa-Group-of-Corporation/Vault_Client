import { useEffect, useMemo, useState } from "react";
import { getLatestTaxUpdate, getTaxDetails } from "../utils";

export const useApplicationFormTax = (selectedData) => {
  const [taxData, setTaxData] = useState({});

  const recentTaxDetails = useMemo(
    () => getTaxDetails(selectedData?.updated_tax),
    [selectedData?.updated_tax],
  );

  const latestUpdate = useMemo(
    () => getLatestTaxUpdate(recentTaxDetails),
    [recentTaxDetails],
  );

  useEffect(() => {
    if (latestUpdate) {
      setTaxData(latestUpdate);
    }
  }, [latestUpdate]);

  return {
    taxData,
    setTaxData,
    recentTaxDetails,
    latestUpdate,
  };
};
