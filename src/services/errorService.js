// services/errorService.js
export const errorService = {
  handleError(error, context = {}) {
    let processedError = {
      message: "An unexpected error occurred",
      status: -1,
      code: "UNKNOWN_ERROR",
      context,
    };
    if (error.response) {
      processedError = {
        message:
          error.response.data?.message ||
          error.response.data.error ||
          "Server error occurred",
        status: error.response.status,
        code: error.response.data?.code || "API_ERROR",
        context,
      };
    } else if (error.request) {
      processedError = {
        message: "Network error - please check your connection",
        status: 0,
        code: "NETWORK_ERROR",
        context,
      };
    } else {
      processedError = {
        message: error.message || "Client error",
        status: -1,
        code: "CLIENT_ERROR",
        context,
      };
    }
    if (process.env.NODE_ENV !== "production") {
      console.error("ErrorService:", processedError);
    }
    return processedError;
  },
};
