const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-teal-600 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-7a2 2 0 00-2-2H6a2 2 0 00-2 2v7a2 2 0 002 2zm10-11V7a4 4 0 00-8 0v3h8z"
              />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-slate-800">خوش آمدید</h1>

          <p className="text-sm text-slate-500 mt-2">
            برای ورود به حساب کاربری خود اطلاعات را وارد کنید
          </p>
        </div>

        <form className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              نام کاربری
            </label>

            <input
              type="text"
              placeholder="نام کاربری خود را وارد کنید"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              رمز عبور
            </label>

            <input
              type="password"
              placeholder="رمز عبور خود را وارد کنید"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-slate-300 accent-teal-600"
              />
              مرا به خاطر بسپار
            </label>

            <a
              href="#"
              className="text-teal-600 hover:text-teal-700 font-medium"
            >
              فراموشی رمز عبور؟
            </a>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-teal-600 hover:bg-teal-700 active:scale-[0.98] text-white font-semibold py-3 transition-all shadow-lg shadow-teal-600/20"
          >
            ورود به حساب
          </button>
        </form>

        <div className="mt-8 text-center text-xs text-slate-400">
          © ۱۴۰۵ تمامی حقوق محفوظ است
        </div>
      </div>
    </div>
  );
};

export default Login;
