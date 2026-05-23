import React, { memo } from "react";
import { Grid } from "@mui/material";
import SideBarTab from "../../SideBarTab";
import FormActions from "./FormActions";
import FormScrollContainer from "./FormScrollContainer";
import FormSectionHeader from "./FormSectionHeader";

const FormShell = ({
  title,
  tabs,
  selected,
  setSelected,
  hoverIndex,
  setHoverIndex,
  gridRef,
  selectedData,
  currentIndex,
  totalSteps,
  isEditMode,
  isSubmitting,
  onBack,
  onNext,
  onSubmit,
  submitText,
  children,
}) => (
  <Grid container spacing={2} sx={{ height: "95vh" }}>
    <Grid item xs={12}>
      <FormSectionHeader title={title || selected} />
    </Grid>

    <Grid
      item
      xl={2}
      lg={2}
      md={2}
      sm={12}
      xs={12}
      sx={{
        width: "100%",
        textAlign: {
          xs: "center",
          sm: "center",
          md: "start",
        },
      }}
    >
      <SideBarTab
        hoverIndex={hoverIndex}
        setHoverIndex={setHoverIndex}
        tabs={tabs}
        setSelectedtab={setSelected}
        gridRef={gridRef}
        selectedData={selectedData}
      />
    </Grid>

    <Grid item xl={10} lg={10} md={10} sm={12} xs={12}>
      <FormScrollContainer ref={gridRef}>{children}</FormScrollContainer>

      <FormActions
        currentIndex={currentIndex}
        totalSteps={totalSteps}
        isEditMode={isEditMode}
        isSubmitting={isSubmitting}
        onBack={onBack}
        onNext={onNext}
        onSubmit={onSubmit}
        submitText={submitText}
      />
    </Grid>
  </Grid>
);

export default memo(FormShell);
