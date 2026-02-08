export const checkInputValidations = (
  email,
  password,
  setErrorMessage,
  errorMessage,
) => {
  if (errorMessage !== null) {
    setErrorMessage(null);
  }
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  if (!emailRegex.test(email)) {
    setErrorMessage("provide a proper mail id");
    return false;
  }

  if (!passRegex.test(password)) {
    setErrorMessage("provide a proper password");
    return false;
  }
  return true;
};
