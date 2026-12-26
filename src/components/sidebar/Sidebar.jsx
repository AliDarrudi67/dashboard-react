import {
  Building2,
  FileText,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
  Wallet,
} from "lucide-react";
import { NavLink } from "react-router";

const Sidebar = () => {
  const menuItems = [
    {
      title: "داشبورد",
      icon: LayoutDashboard,
      path: "/",
    },
    {
      title: "کاربران",
      icon: Users,
      path: "/users",
    },
    {
      title: "شرکت‌ها",
      icon: Building2,
      path: "/companies",
    },
    {
      title: "حساب‌ها",
      icon: Wallet,
      path: "/accounts",
    },
    {
      title: "درخواست‌ها",
      icon: FileText,
      path: "/requests",
    },
  ];

  return (
    <aside className="w-64 min-h-screen bg-white border-l border-slate-200 flex flex-col">
      {/* Logo */}
      <div className="h-16 px-6 flex items-center gap-3 border-b border-slate-100">
        <div className="w-9 h-9 rounded-xl bg-teal-600 flex items-center justify-center text-white font-bold">
          H
        </div>

        <span className="font-bold text-slate-800">Hi Hesab</span>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-4 space-y-1">
        <p className="text-[11px] font-semibold text-slate-400 px-3 mb-4">
          منوی اصلی
        </p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition-all ${
                  isActive
                    ? "bg-teal-50 text-teal-700 font-semibold"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                }`
              }
            >
              <Icon size={19} strokeWidth={1.8} />
              <span>{item.title}</span>
            </NavLink>
          );
        })}

        <div className="pt-6">
          <p className="text-[11px] font-semibold text-slate-400 px-3 mb-4">
            تنظیمات
          </p>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition-all ${
                isActive
                  ? "bg-teal-50 text-teal-700 font-semibold"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
              }`
            }
          >
            <Settings size={19} strokeWidth={1.8} />
            <span>تنظیمات</span>
          </NavLink>
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-100">
        <button className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-all">
          <LogOut size={19} strokeWidth={1.8} />
          <span>خروج از حساب</span>
        </button>

        <p className="text-[11px] text-center text-slate-400 mt-4">
          نسخه 1.0.0
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
