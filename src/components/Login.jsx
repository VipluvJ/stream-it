import { useRef } from "react";

import { useState } from "react";
import { checkInputValidations } from "../utils/checkInputValidations";
const Login = () => {
  const [login, setLogin] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const fullname = useRef(null);
  const email = useRef(null);
  const password = useRef(null);

  const handleInputView = () => {
    checkInputValidations(
      email.current.value,
      password.current.value,
      setErrorMessage,
      errorMessage,
    );
    console.log("fullname", fullname);
    console.log("email", email);
    console.log("password", password);
  };

  const handleAuthView = () => {
    // can also toggle stated directly setLogin(!login)

    if (!login) {
      console.log(login);
      setLogin(true);
    } else {
      console.log(login);
      setLogin(false);
    }
  };

  return (
    <div className="h-screen relative">
      {" "}
      <img
        className=" absolute inset-0 h-full w-full object-cover"
        src="https://assets.nflxext.com/ffe/siteui/vlv3/6d631aa6-567d-46ef-a644-b5b00e4334d2/web/IN-en-20251215-TRIFECTA-perspective_f1cab02a-e42b-4913-a7d9-c5fe0f94f68d_large.jpg"
        alt="logo"
      />
      <div className="relative flex items-center justify-center h-full">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="md:w-3/12 md:h-6/12 border-4 bg-black/50  border-none rounded-tl-4xl rounded-br-4xl flex justify-center items-center flex-col"
        >
          {" "}
          {login ? (
            <span className="py-2 px-2">
              {" "}
              <input
                className="h-10 w-60 text-center  bg-black/40 rounded-2xl text-white  border-3 border-red-700 border-solid outline-0"
                type="text"
                ref={fullname}
                onChange={(e) => e.target.value}
                placeholder="Enter Fullname"
                required={true}
                name="fullname"
              />
            </span>
          ) : null}
          <span className="py-2 px-2">
            {" "}
            <input
              className="h-10 w-60 text-center bg-black/40 rounded-2xl text-white  border-3 border-red-700 border-solid outline-0"
              type="email"
              ref={email}
              onChange={(e) => e.target.value}
              placeholder="Enter Email"
              required={true}
              name="email"
            />
          </span>
          <span className="py-2 px-2">
            {" "}
            <input
              className="h-10 w-60 text-center bg-black/40 rounded-2xl text-white  border-3 border-red-700 border-solid outline-0"
              type="password"
              ref={password}
              onChange={(e) => e.target.value}
              placeholder="Enter Password"
              name="password"
              required={true}
            />
          </span>
          <div
            className="flex justify-center items-center flex-col"
            onClick={handleInputView}
          >
            <label className=" py-2 px-2 text-red-700"> {errorMessage}</label>
            {login ? (
              <button className=" py-2 px-2 h-10 w-40 bg-red-500/80 rounded-2xl">
                Sign Up
              </button>
            ) : (
              <button className=" py-2 px-2 h-10 w-40 bg-red-500/80 rounded-2xl">
                Login
              </button>
            )}
            <span className="text-amber-50">
              Already have an account ?
              <button
                type="button"
                className="py-2 px-2 underline font-bold text-red-600"
                onClick={handleAuthView}
              >
                Login
              </button>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
