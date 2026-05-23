export const getTaxDetails = (updatedTax) => {
  if (!updatedTax) {
    return [];
  }

  try {
    const parsedTaxDetails = JSON.parse(updatedTax);
    return Array.isArray(parsedTaxDetails) ? parsedTaxDetails : [];
  } catch (error) {
    console.error("Error parsing updated_tax:", error);
    return [];
  }
};

export const getLatestTaxUpdate = (taxDetails) => {
  if (!Array.isArray(taxDetails) || taxDetails.length === 0) {
    return null;
  }

  const validTaxDetails = taxDetails.filter(
    (item) =>
      item?.tax_announcement_date &&
      !Number.isNaN(new Date(item.tax_announcement_date).getTime()),
  );

  if (validTaxDetails.length === 0) {
    return null;
  }

  return validTaxDetails.reduce((latest, current) =>
    new Date(latest.tax_announcement_date) >
    new Date(current.tax_announcement_date)
      ? latest
      : current,
  );
};

export const updateStateByEvent = (setState) => (event) => {
  const { name, value, type, checked } = event.target;

  setState((previousState) => ({
    ...previousState,
    [name]: type === "checkbox" ? checked : value,
  }));
};
