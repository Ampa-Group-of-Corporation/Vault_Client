import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import LocalDatabase from "./LocalDatabase";
class Helpers {
  transform = (head) => {
    return head
      ?.toLowerCase()
      ?.replace(/ /g, "_")
      ?.replace(/[^a-z_]/g, "");
    // return head?.match(/[^a-z_]/g)
    //   ? head
    //   : head
    //       ?.toLowerCase()
    //       ?.replace(/ /g, "_")
    //       ?.replace(/[^a-z_]/g, "");
  };
  transformString = (input) => {
    let words = input?.split("_");
    let transformed = words
      ?.map((word) => word?.charAt(0)?.toUpperCase() + word?.slice(1))
      ?.join(" ");
    return transformed;
  };
  toCapitalize = (str) => {
    return str !== undefined && str?.charAt(0)?.toUpperCase() + str?.slice(1);
  };
  sequenceNumber = (length) => {
    return Array.from({ length }, (_, index) => index + 1);
  };
  formatAadhar = (value = "") =>
    value
      .replace(/\D/g, "")
      .slice(0, 12)
      .replace(/(\d{4})(?=\d)/g, "$1 ");

  constructor() {
    this.defaultOptions = {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      style: {
        width: "300px",
        height: "auto",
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

  convertValue = (chitId) => {
    const ConversionValue = {
      L: 100000,
      l: 100000,
      K: 1000,
      k: 1000,
      C: 10000000,
      c: 10000000,
    };
    const match = chitId?.match(/^MC(\d+(\.\d+)?)([A-Za-z])\/.*/);
    if (match) {
      const numericPart = parseFloat(match[1]);
      const unit = match[3];

      if (ConversionValue.hasOwnProperty(unit)) {
        return numericPart * ConversionValue[unit];
      }
    }
    return null;
  };

  convertToNumericValue = (value) => {
    const numericPart = parseFloat(value);
    const suffix = value?.match(/[a-zA-Z]$/);

    if (!suffix) {
      return numericPart || 0;
    }

    const multiplier = {
      K: 1000,
      M: 1000000,
      B: 1000000000,
      L: 100000,
      C: 10000000,
    };

    const suffixChar = suffix[0]?.toUpperCase();
    return numericPart * (multiplier[suffixChar] || 1);
  };

  toolTipValue = (value) => {
    let statuses = {
      Rejected: "Your request is Rejected.please contact admin",
      Pending: "Request is pending for approval",
    };
    return statuses[value] || "";
  };
  getProfileImage = (age, gender) => {
    let imageUrl = "";

    if (age >= 0 && age <= 12) {
      imageUrl =
        gender === "female"
          ? "https://icon-library.com/images/girl-icon-png/girl-icon-png-28.jpg"
          : "https://cdn-icons-png.flaticon.com/512/7515/7515335.png";
    } else if (age >= 12 && age <= 18) {
      imageUrl =
        gender === "female"
          ? "https://secureservercdn.net/198.71.233.86/ljl.55b.myftpupload.com/wp-content/uploads/2018/07/Donielle-Nyland.png?time=1647878635"
          : "https://cdn-icons-png.flaticon.com/512/194/194828.png";
    } else if (age >= 18 && age <= 35) {
      imageUrl =
        gender === "female"
          ? "https://creazilla-store.fra1.digitaloceanspaces.com/icons/7914213/woman-icon-sm.png"
          : "https://creazilla-store.fra1.digitaloceanspaces.com/icons/7915246/male-icon-md.png";
    } else if (age >= 35 && age <= 50) {
      imageUrl =
        gender === "female"
          ? "https://cdn1.iconfinder.com/data/icons/user-pictures/100/female1-512.png"
          : "https://cdn0.iconfinder.com/data/icons/user-pictures/100/matureman1-512.png";
    } else {
      imageUrl =
        gender === "female"
          ? "https://cdn.icon-icons.com/icons2/1736/PNG/512/4043254-avatar-elderly-grandma-nanny_113280.png"
          : "https://cdn4.iconfinder.com/data/icons/avatar-circle-1-1/72/36-1024.png";
    }

    return imageUrl;
  };

  priceFormate(value) {
    if (!value) {
      return "0";
    }
    return new Intl.NumberFormat("en-IN").format(value);
  }

  // numberToWords(num) {
  //   if (num === 0) return "Zero";

  //   const a = [
  //     "",
  //     "One",
  //     "Two",
  //     "Three",
  //     "Four",
  //     "Five",
  //     "Six",
  //     "Seven",
  //     "Eight",
  //     "Nine",
  //     "Ten",
  //     "Eleven",
  //     "Twelve",
  //     "Thirteen",
  //     "Fourteen",
  //     "Fifteen",
  //     "Sixteen",
  //     "Seventeen",
  //     "Eighteen",
  //     "Nineteen",
  //   ];

  //   const b = [
  //     "",
  //     "",
  //     "Twenty",
  //     "Thirty",
  //     "Forty",
  //     "Fifty",
  //     "Sixty",
  //     "Seventy",
  //     "Eighty",
  //     "Ninety",
  //   ];

  //   const places = [
  //     { value: 10000000, str: "Crore" },
  //     { value: 100000, str: "Lakh" },
  //     { value: 1000, str: "Thousand" },
  //     { value: 100, str: "Hundred" },
  //   ];

  //   function convert(n) {
  //     if (n < 20) return a[n];
  //     if (n < 100)
  //       return b[Math.floor(n / 10)] + (n % 10 ? " " + a[n % 10] : "");
  //     return "";
  //   }

  //   let result = "";

  //   for (const p of places) {
  //     if (num >= p.value) {
  //       result += convert(Math.floor(num / p.value)) + " " + p.str + " ";
  //       num = num % p.value;
  //     }
  //   }

  //   if (num > 0) {
  //     result += convert(num);
  //   }

  //   return result.trim() + " Only";
  // }

  numberToWords(num) {
    if (num === 0) return "Zero Only";

    const a = [
      "",
      "One",
      "Two",
      "Three",
      "Four",
      "Five",
      "Six",
      "Seven",
      "Eight",
      "Nine",
      "Ten",
      "Eleven",
      "Twelve",
      "Thirteen",
      "Fourteen",
      "Fifteen",
      "Sixteen",
      "Seventeen",
      "Eighteen",
      "Nineteen",
    ];

    const b = [
      "",
      "",
      "Twenty",
      "Thirty",
      "Forty",
      "Fifty",
      "Sixty",
      "Seventy",
      "Eighty",
      "Ninety",
    ];

    const places = [
      { value: 10000000, singular: "Crore", plural: "Crores" },
      { value: 100000, singular: "Lakh", plural: "Lakhs" },
      { value: 1000, singular: "Thousand", plural: "Thousands" },
      { value: 100, singular: "Hundred", plural: "Hundreds" },
    ];

    function convert(n) {
      if (n < 20) return a[n];

      if (n < 100) {
        return b[Math.floor(n / 10)] + (n % 10 ? " " + a[n % 10] : "");
      }

      return "";
    }

    let result = "";

    for (const p of places) {
      if (num >= p.value) {
        const count = Math.floor(num / p.value);

        result +=
          convert(count) + " " + (count > 1 ? p.plural : p.singular) + " ";

        num = num % p.value;
      }
    }

    if (num > 0) {
      result += convert(num);
    }

    return result.trim() + " Only";
  }

  createFormData(postData) {
    const formData = new FormData();
    Object.entries(postData).forEach(([key, value]) => {
      if (Array.isArray(value) && value.every((file) => file instanceof File)) {
        value.forEach((file) => formData.append(key, file, file.name));
      } else if (value instanceof File) {
        formData.append(key, value, value.name);
      } else {
        formData.append(key, value);
      }
    });
    return formData;
  }

  getIncidentalCharges = (chitValue) => {
    const value = Number(chitValue);

    const charge = LocalDatabase?.INCIDENTAL_CHARGES?.find(
      (item) => item.chit_value === value,
    );

    if (!charge) {
      return {
        icCharges: 0,
        sgst: 0,
        cgst: 0,
        total: 0,
      };
    }

    return {
      icCharges: charge.ic,
      sgst: charge.sgst,
      cgst: charge.cgst,
      total: charge.total,
    };
  };

  validateAllFields = (data) => {
    let errorValidation = {};
    let isValid = true;

    const formatLabel = (key) => this.toCapitalize(key.replace(/_/g, " "));

    const validate = (obj, parentKey = "") => {
      Object?.keys(obj)?.forEach((key) => {
        const value = obj[key];
        const fieldName = parentKey ? `${parentKey}.${key}` : key;

        // ✅ If object → recursive
        if (
          typeof value === "object" &&
          value !== null &&
          !Array.isArray(value)
        ) {
          validate(value, fieldName);
        }

        // ✅ If array
        else if (Array.isArray(value)) {
          if (value.length === 0) {
            errorValidation[fieldName] = `${formatLabel(key)} is required*`;
            isValid = false;
          } else {
            // 🔥 Validate each item inside array
            value.forEach((item, index) => {
              if (typeof item === "object" && item !== null) {
                validate(item, `${fieldName}.${index}`);
              } else {
                // for primitive arrays
                if (
                  item === undefined ||
                  item === null ||
                  item.toString().trim() === ""
                ) {
                  errorValidation[`${fieldName}.${index}`] =
                    `${formatLabel(key)} is required*`;
                  isValid = false;
                }
              }
            });
          }
        }

        // ✅ Normal field
        else {
          if (
            value === undefined ||
            value === null ||
            value.toString().trim() === ""
          ) {
            errorValidation[fieldName] = `${formatLabel(key)} is required*`;
            isValid = false;
          }
        }
      });
    };

    validate(data);

    return { isValid, errorValidation };
  };

  formatLotId = (value) => {
    if (!value) return "";

    // remove prefix if already exists
    const num = String(value).replace(/[^0-9]/g, "");

    return `MFC-${num.padStart(2, "0")}`;
  };
}

export default new Helpers();
