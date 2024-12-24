import React, { createContext, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { fetchDynamicResource }  from "./resourceSlice";

const GlobalDataContext = createContext();

export const GlobalDataProvider = ({ children }) => {
  const dispatch = useDispatch();
  const [hasFetchedData, setHasFetchedData] = useState(false);

  useEffect(() => {
    if (!hasFetchedData) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
      dispatch(fetchDynamicResource({ resourceType: "getAllBranches" }));
      dispatch(fetchDynamicResource({ resourceType: "getAllEmployeeAttributes" }));
      setHasFetchedData(true); 
    }
  }, [dispatch, hasFetchedData]);

  return (
    <GlobalDataContext.Provider value={{}}>
      {children}
    </GlobalDataContext.Provider>
  );
};
