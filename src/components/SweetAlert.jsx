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
      inputValue: inputState,
      customClass: { },
      preConfirm: (value) => {
        if (!value) {
          Swal.showValidationMessage('Please enter a reason');
          return false; 
        }
        setInputState(value); 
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
