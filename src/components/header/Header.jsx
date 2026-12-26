const Header = () => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
      {/* Right side */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-teal-600 flex items-center justify-center text-white font-bold">
          H
        </div>

        <div>
          <h1 className="text-sm font-bold text-slate-800">پنل مدیریت</h1>
          <p className="text-[11px] text-slate-400">خوش آمدید</p>
        </div>
      </div>

      {/* Left side */}
      <div className="flex items-center gap-4">
        <div className="hidden sm:block text-left">
          <p className="text-sm font-semibold text-slate-700">مدیر سیستم</p>
          <p className="text-xs text-slate-400">خوش آمدید 👋</p>
        </div>

        <div className="w-10 h-10 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-700 font-bold text-sm">
          A
        </div>
      </div>
    </header>
  );
};

export default Header;
