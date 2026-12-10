
export const serverUrl = import.meta.env.VITE_BACKEND_URL;

export const config = {
  baseUrl: serverUrl || "http://localhost:8000",
};

// export const serverUrl = import.meta.env.VITE_BACKEND_URL;

// const checkConfig = (server) => {
//   let config = {};
//   switch (server) {
//     case "production":
//       config = {
//         baseUrl: "http://localhost:8000",
//       };
//       break;
//     case "local":
//       config = {
//         baseUrl: "http://localhost:8000",
//       };
//       break;
//     default:
//       break;
//   }
//   return config;
// };
// // export const serverUrl = "http://localhost:5000";
// export const selectServer = "local";
// export const config = checkConfig(selectServer);
