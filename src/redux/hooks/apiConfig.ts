// export const API_BASE_URL = "https://api.braens.eu";

// export const getApiConnectionErrorMessage = () =>
//   `Cannot connect to the API server at ${API_BASE_URL}. Start the backend server or check your network connection.`;

const configuredApiEndpoint = import.meta.env.VITE_API_ENDPOINT?.trim() || "https://daan-aktg.onrender.com";

if (!configuredApiEndpoint) {
  throw new Error("VITE_API_ENDPOINT is not defined in environment variables");
}

export const API_BASE_URL = configuredApiEndpoint.replace(/\/+$/, "");

export const getApiConnectionErrorMessage = () =>
  `Cannot connect to the API server at ${API_BASE_URL}. Start the backend server or update VITE_API_ENDPOINT in .env, then restart the frontend dev server.`;
