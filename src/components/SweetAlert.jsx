// import Swal from 'sweetalert2';
// import withReactContent from 'sweetalert2-react-content';
// import React, { useEffect } from 'react';

// const MySwal = withReactContent(Swal);

// const SweetAlert = ({ 
//   title, 
//   text, 
//   icon, 
//   showConfirmButton, 
//   confirmButtonText, 
//   showCancelButton, 
//   cancelButtonText, 
//   onConfirm, 
//   onCancel, 
//   customClass,
//   trigger,
//   input,             
//   inputPlaceholder, 
//   inputDefaultValue,
// }) => {

// const showAlert = () => {
//     MySwal.fire({
//       title: title,
//       text: text,
//       icon: icon,
//       showConfirmButton: showConfirmButton,
//       confirmButtonText: confirmButtonText,
//       showCancelButton: showCancelButton,
//       cancelButtonText: cancelButtonText,
//       input: input,                       
//       inputPlaceholder: inputPlaceholder, 
//       inputValue: inputDefaultValue,
//       customClass: {
//         container: customClass.container,
//         popup: customClass.popup,
//         header: customClass.header,
//         title: customClass.title,
//         closeButton: customClass.closeButton,
//         icon: customClass.icon,
//         image: customClass.image,
//         htmlContainer: customClass.htmlContainer,
//         input: customClass.input,
//         inputLabel: customClass.inputLabel,
//         validationMessage: customClass.validationMessage,
//         actions: customClass.actions,
//         confirmButton: customClass.confirmButton,
//         denyButton: customClass.denyButton,
//         cancelButton: customClass.cancelButton,
//         loader: customClass.loader,
//         footer: customClass.footer,
//         timerProgressBar: customClass.timerProgressBar,
//       }
//     }).then((result) => {
//       if (result.isConfirmed) {
//         onConfirm && onConfirm();
//       } else if (result.isDismissed) {
//         onCancel && onCancel();
//       }
//     });
//   };
//   useEffect(() => {
//     if (trigger) {
//       showAlert();
//     }
//   }, [trigger]);

//   return null; 
// };

// export default SweetAlert;


// import Swal from 'sweetalert2';
// import withReactContent from 'sweetalert2-react-content';
// import React, { useEffect } from 'react';

// const MySwal = withReactContent(Swal);

// const SweetAlert = ({ 
//   title, 
//   text, 
//   icon, 
//   showConfirmButton, 
//   confirmButtonText, 
//   showCancelButton, 
//   cancelButtonText, 
//   onConfirm, 
//   onCancel, 
//   customClass,
//   trigger,
//   input,
//   inputPlaceholder,
//   inputState, 
//   setInputState, 
// }) => {

//   const showAlert = () => {
//     MySwal.fire({
//       title: title,
//       text: text,
//       icon: icon,
//       showConfirmButton: showConfirmButton,
//       confirmButtonText: confirmButtonText,
//       showCancelButton: showCancelButton,
//       cancelButtonText: cancelButtonText,
//       input: input,
//       inputPlaceholder: inputPlaceholder,
//       inputValue: inputState,
//       customClass: {
//         container: customClass?.container,
//         popup: customClass?.popup,
//         header: customClass?.header,
//         title: customClass?.title,
//         closeButton: customClass?.closeButton,
//         icon: customClass?.icon,
//         image: customClass?.image,
//         htmlContainer: customClass?.htmlContainer,
//         input: customClass?.input,
//         inputLabel: customClass?.inputLabel,
//         validationMessage: customClass?.validationMessage,
//         actions: customClass?.actions,
//         confirmButton: customClass?.confirmButton,
//         denyButton: customClass?.denyButton,
//         cancelButton: customClass?.cancelButton,
//         loader: customClass?.loader,
//         footer: customClass?.footer,
//         timerProgressBar: customClass?.timerProgressBar,
//       },
//       preConfirm: (value) => {
//         setInputState(value); 
//         return value; 
//       },
//     }).then((result) => {
//       if (result.isConfirmed) {
//         onConfirm && onConfirm(inputState); 
//       } else if (result.isDismissed) {
//         onCancel && onCancel();
//       }
//     });
//   };

//   useEffect(() => {
//     if (trigger) {
//       showAlert();
//     }
//   }, [trigger]);

//   return null;
// };

// export default SweetAlert;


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
      customClass: {
        container: customClass?.container,
        popup: customClass?.popup,
        header: customClass?.header,
        title: customClass?.title,
        closeButton: customClass?.closeButton,
        icon: customClass?.icon,
        image: customClass?.image,
        htmlContainer: customClass?.htmlContainer,
        input: customClass?.input,
        inputLabel: customClass?.inputLabel,
        validationMessage: customClass?.validationMessage,
        actions: customClass?.actions,
        confirmButton: customClass?.confirmButton,
        denyButton: customClass?.denyButton,
        cancelButton: customClass?.cancelButton,
        loader: customClass?.loader,
        footer: customClass?.footer,
        timerProgressBar: customClass?.timerProgressBar,
      },
      preConfirm: (value) => {
        if (!value) {
          Swal.showValidationMessage('Please enter a reason');
          return false; // Prevent the alert from closing
        }
        setInputState(value); // Update the input state
        return value; // Return the value to be passed to onConfirm
      },
    }).then((result) => {
      if (result.isConfirmed) {
        onConfirm && onConfirm(result.value); // Pass the input value to onConfirm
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
