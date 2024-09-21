import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Default options for notifications
const defaultOptions = {
  position:"top-center",
  autoClose: 3000, // Duration in ms before it automatically closes (5 seconds)
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  style: {
    width: '300px', // Custom width
    height: '60px', // Custom height
  },
};

// Export a function to trigger success toast with custom options
export const notifySuccess = (message, options = {}) => {
  toast.success(message, {
    ...defaultOptions,
    ...options,
  });
};

// Export a function to trigger error toast with custom options
export const notifyError = (message, options = {}) => {
  toast.error(message, {
    ...defaultOptions,
    ...options,
  });
};

// Export a function to trigger info toast with custom options
export const notifyInfo = (message, options = {}) => {
  toast.info(message, {
    ...defaultOptions,
    ...options,
  });
};
