import html2canvas from "html2canvas";
import { instance } from "../utills/instance";
 
export async function captureAndSend(payload, apiUrl) {
  try {
    const canvas = await html2canvas(document.body);
    const imageBase64 = canvas.toDataURL("image/png");
 
    const formData = new FormData();
    formData.append("image_url", imageBase64);
 
    Object.entries(payload).forEach(([key, value]) => {
      formData.append(key, value);
    });
    const response = await instance.post(apiUrl, {
      body: formData,
    });
    console.log(response,"captured response")
    return response.json();
  } catch (error) {
    console.error("Error capturing/sending image:", error);
  }
}