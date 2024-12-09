import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import React, { useEffect } from 'react';

const MySwal = withReactContent(Swal);
const SweetAlert = ({ 
  title, 
  text, 
  icon, 
  showConfirmButton, 
  confirmButtonText, 
  showCancelButton, 
  cancelButtonText, 
  onConfirm, 
  onCancel, 
  customClass,
  trigger,
  input,
  inputPlaceholder,
  inputState, 
  setInputState, 
}) => {

  const showAlert = () => {
    MySwal.fire({
      title: title,
      text: text,
      icon: icon,
      showConfirmButton: showConfirmButton,
      confirmButtonText: confirmButtonText,
      showCancelButton: showCancelButton,
      cancelButtonText: cancelButtonText,
      input: input,
      inputPlaceholder: inputPlaceholder,
      customClass: { },
      inputValue: inputState || "", 
      preConfirm: (value) => {
        if (input && !value) {
          Swal.showValidationMessage("Please enter a reason");
          return false;
        }
        if (setInputState) {
          setInputState(value); // Only call setInputState if it exists
        }
        return value;
      },
    }).then((result) => {
      if (result.isConfirmed) {
        onConfirm && onConfirm(result.value); 
      } else if (result.isDismissed) {
        onCancel && onCancel();
      }
    });
  };

  useEffect(() => {
    if (trigger) {
      showAlert();
    }
  }, [trigger]);

  return null;
};

export default SweetAlert;
