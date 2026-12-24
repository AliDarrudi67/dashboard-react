export const ApiEndpoints = {
  admin: {
    login: "admin/login.php",
    tokenValidate: (token) =>
      `admin/tokenValidate.php?token=${encodeURIComponent(token)}`,
  },
};
