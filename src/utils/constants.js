export const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${import.meta.env.AUTHORIZATION_KEY}`,
  },
};
// `Bearer ${import.meta.env.AUTHORIZATION_KEY}`
