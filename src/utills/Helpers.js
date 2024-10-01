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
  convertValue = (value) => {
    const ConversionValue = {
      'L': 100000,
      'l': 100000,
      'K': 1000,
      'k': 1000,
      'C': 10000000,
      'c': 10000000
    };
  
    if (value.length <= 1) {
      return value;
    }
    let PointValue = parseFloat(value);
  
    const insertionValue = value.charAt(value.length - 1);
    if (ConversionValue.hasOwnProperty(insertionValue)) {
      PointValue *= ConversionValue[insertionValue];
    }
    return PointValue;
  }
  
  toolTipValue = (value) => {
    let statuses = {
      'Rejected' :'Your request is Rejected.please contact admin',
      'Pending' : 'Request is pending for approval',
    }
    
      return statuses[value] || "" ;
    
  }  
}

export default new Helpers();
