import { getApiEndpoint } from "./ReportsData"

class ReportAPI {
  static async generateReport(subModule, reportValue, formData, exportType = 'PDF') {
    try {
      const endpoint = getApiEndpoint(subModule, reportValue);
      
      const payload = {
        // reportType: reportValue,
        // module: subModule,
        // exportFormat: exportType,
        parameters: formData
      };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken')}` // Add auth if needed
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      // Handle different response types
      const contentType = response.headers.get('content-type');
      
      if (contentType && contentType.includes('application/json')) {
        // JSON response (probably contains download URL or report data)
        const data = await response.json();
        return {
          success: true,
          data,
          type: 'json'
        };
      } else {
        // Binary response (direct file download)
        const blob = await response.blob();
        const filename = this.getFilenameFromResponse(response) || 
                        `${reportValue.replace(/\s+/g, '_')}_${Date.now()}.${exportType.toLowerCase()}`;
        
        return {
          success: true,
          data: { blob, filename },
          type: 'file'
        };
      }
    } catch (error) {
      console.error('Report generation failed:', error);
      return {
        success: false,
        error: error.message || 'Failed to generate report'
      };
    }
  }

  static getFilenameFromResponse(response) {
    const contentDisposition = response.headers.get('content-disposition');
    if (contentDisposition) {
      const filenameMatch = contentDisposition.match(/filename="(.+)"/);
      return filenameMatch ? filenameMatch[1] : null;
    }
    return null;
  }

  static downloadFile(blob, filename) {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }

  // Validate form data before sending
  static validateFormData(subModule, reportValue, formData) {
    const errors = [];
    
    // Common validations
    if (!subModule) errors.push('Sub module is required');
    if (!reportValue) errors.push('Report type is required');
    
    // Module-specific validations
    switch (subModule) {
      case 'Account Transation':
        if (['General Ledger', 'General Ledger V2'].includes(reportValue)) {
          if (!formData.ledger_name) errors.push('Ledger Name is required');
        }
        break;
      case 'Application':
        if (reportValue === 'Application List') {
          if (!formData.branch) errors.push('Branch is required');
        }
        break;
      case 'Auction':
        if (!formData.chit_id) errors.push('Chit ID is required for auction reports');
        break;
      // Add more validations as needed
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

export default ReportAPI;
