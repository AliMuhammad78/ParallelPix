import axios from "axios";

const api = axios.create({
  baseURL: "/api",
});


// ================= HEALTH CHECK =================

export const checkHealth = async () => {
  const response = await api.get("/health");
  return response.data;
};


// ================= HARDWARE INFORMATION =================

export const getHardwareInfo = async () => {
  const response = await api.get("/hardware/");
  return response.data.data;
};


// ================= IMAGE PROCESSING =================

export const processImage = async ({
  file,
  operation = "grayscale",
  device = "compare",
  width = 512,
  height = 512,
}) => {
  const formData = new FormData();

  formData.append("file", file);
  formData.append("operation", operation);
  formData.append("device", device);
  formData.append("width", width);
  formData.append("height", height);

  const response = await api.post(
    "/processing/",
    formData
  );

  return response.data.data;
};


// ================= BATCH PROCESSING =================

export const processBatch = async ({
  files,
  operation = "grayscale",
  device = "compare",
  width = 512,
  height = 512,
}) => {
  const formData = new FormData();

  Array.from(files).forEach((file) => {
    formData.append("files", file);
  });

  formData.append("operation", operation);
  formData.append("device", device);
  formData.append("width", width);
  formData.append("height", height);

  const response = await api.post(
    "/batch/",
    formData
  );

  return response.data.data;
};


// ================= BENCHMARKING =================

export const runBenchmark = async ({
  operation = "grayscale",
  width = 512,
  height = 512,
} = {}) => {
  const response = await api.post("/benchmark/", {
    operation,
    width,
    height,
  });

  return response.data.data;
};


// ================= REPORT DOWNLOAD =================

export const downloadReport = async (
  results,
  format = "csv"
) => {
  const response = await api.post(
    "/benchmark/report/",
    results,
    {
      params: { format },
      responseType: "blob",
    }
  );

  const url = URL.createObjectURL(response.data);

  const link = document.createElement("a");

  link.href = url;
  link.download = `parallelpix_benchmark.${format}`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
};


// ================= IMAGE DOWNLOAD =================

export const downloadImage = async (
  imageUrl,
  filename = "parallelpix_output.png"
) => {
  const response = await axios.get(imageUrl, {
    responseType: "blob",
  });

  const url = URL.createObjectURL(response.data);

  const link = document.createElement("a");

  link.href = url;
  link.download = filename;

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
};


// ================= ERROR HANDLING =================

export const getErrorMessage = (error) => {
  const detail = error.response?.data?.detail;

  if (typeof detail === "string") {
    return detail;
  }

  if (Array.isArray(detail)) {
    return detail
      .map((item) => item.msg)
      .join(", ");
  }

  if (!error.response) {
    return "Unable to connect to the backend server.";
  }

  return error.message || "Something went wrong.";
};


export default api;