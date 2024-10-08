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
  trigger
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
      customClass: {
        container: customClass.container,
        popup: customClass.popup,
        header: customClass.header,
        title: customClass.title,
        closeButton: customClass.closeButton,
        icon: customClass.icon,
        image: customClass.image,
        htmlContainer: customClass.htmlContainer,
        input: customClass.input,
        inputLabel: customClass.inputLabel,
        validationMessage: customClass.validationMessage,
        actions: customClass.actions,
        confirmButton: customClass.confirmButton,
        denyButton: customClass.denyButton,
        cancelButton: customClass.cancelButton,
        loader: customClass.loader,
        footer: customClass.footer,
        timerProgressBar: customClass.timerProgressBar,
      }
    }).then((result) => {
      if (result.isConfirmed) {
        onConfirm && onConfirm();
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
