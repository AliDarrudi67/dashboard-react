import { useState } from "react";
import { useNavigate } from "react-router";
import Error from "../../../components/error/Error";
import Input from "../../../components/input/Input";
import { ApiEndpoints } from "../../../config/apiEndPoints";
import { environment } from "../../../config/environment";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [formError, setFormError] = useState("");
  const navigate = useNavigate();

  async function login(e) {
    e.preventDefault();
    if (!username) {
      setUsernameError("نام کاربری الزامی است");
      return;
    }
    if (!password) {
      setPasswordError("رمز عبور الزامی است");
      return;
    }

    try {
      const response = await fetch(
        environment.baseUrl + ApiEndpoints.admin.login,
        {
          method: "post",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username,
            password,
          }),
        },
      );
      const data = await response.json();
      if (!data.result) {
        setFormError(data.error);
        return;
      }
      setFormError("");
      localStorage.setItem("token", data.token);
      navigate("/");
    } catch (error) {
      console.error(error);
    }
  }

  function setInput(value, type) {
    if (type == "username") {
      setUsernameError("");
      setUsername(value);
    } else if (type == "password") {
      setPasswordError("");
      setPassword(value);
    }
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-slate-800">خوش آمدید</h1>

          <p className="text-sm text-slate-500 mt-2">
            برای ورود به حساب کاربری خود اطلاعات را وارد کنید
          </p>
        </div>

        <form className="space-y-5">
          <Input
            label="نام کاربری"
            value={username}
            onChange={(value) => {
              setInput(value, "username");
            }}
          />
          <Error message={usernameError} />

          <Input
            label="رمز عبور"
            value={password}
            type="password"
            onChange={(value) => {
              setInput(value, "password");
            }}
          />
          <Error message={passwordError} />

          <button
            type="submit"
            onClick={login}
            className="w-full rounded-xl bg-teal-600 hover:bg-teal-700 active:scale-[0.98] text-white font-semibold py-3 transition-all shadow-lg shadow-teal-600/20"
          >
            ورود به حساب
          </button>
        </form>
        <Error message={formError} />
      </div>
    </div>
  );
};

export default Login;
