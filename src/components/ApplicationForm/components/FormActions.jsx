import React, { memo } from "react";
import { Box } from "@mui/material";
import TouchButton from "../../Buttons/TouchButton";

const FormActions = ({
  currentIndex,
  totalSteps,
  isEditMode,
  isSubmitting,
  onBack,
  onNext,
  onSubmit,
  submitText,
}) => {
  const isLastStep = currentIndex >= totalSteps - 1;
  const buttonText =
    submitText || (isLastStep ? (isEditMode ? "Update" : "Save") : "Next");

  const handleClick = () => {
    if (isLastStep) {
      onSubmit?.();
      return;
    }

    onNext?.();
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        gap: 1.5,
        px: 3,
        py: 2,
      }}
    >
      {currentIndex > 0 && (
        <TouchButton
          text="Back"
          disabled={isSubmitting}
          onClick={onBack}
          style={{ minWidth: 90 }}
        />
      )}

      <TouchButton
        text={buttonText}
        disabled={isSubmitting}
        onClick={handleClick}
        style={{ minWidth: 100 }}
      />
    </Box>
  );
};

export default memo(FormActions);
