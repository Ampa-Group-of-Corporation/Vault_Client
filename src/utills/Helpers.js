import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

class Helpers {
  transform = (head) => {
    return head
      ?.toLowerCase()
      ?.replace(/ /g, "_")
      ?.replace(/[^a-z_]/g, ""); 
  };

  transformString = (input) => {
    let words = input.split('_');
    let transformed = words.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    return transformed;
  }

  constructor() {
    this.defaultOptions = {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      style: {
        width: '300px',
        height: '60px',
      },
    };

    this.notifySuccess = this.notifySuccess.bind(this);
    this.notifyError = this.notifyError.bind(this);
    this.notifyInfo = this.notifyInfo.bind(this);
  }

  notifySuccess(message, options = {}) {
    toast.success(message, {
      ...this.defaultOptions,  
      ...options, 
    });
  }

  notifyError(message, options = {}) {
    toast.error(message, {
      ...this.defaultOptions,  
      ...options,
    });
  }

  notifyInfo(message, options = {}) {
    toast.info(message, {
      ...this.defaultOptions,  
      ...options,
    });
  }
}

export default new Helpers();
