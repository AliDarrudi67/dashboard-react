import {
  ArrowUpLeft,
  Building2,
  FileText,
  MoreHorizontal,
  TrendingDown,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const Index = () => {
  const stats = [
    {
      title: "مجموع درخواست‌ها",
      value: "۱,۲۴۸",
      change: "+۱۲.۵٪",
      positive: true,
      icon: FileText,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "مجموع کاربران",
      value: "۳۸۶",
      change: "+۸.۲٪",
      positive: true,
      icon: Users,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "شرکت‌های فعال",
      value: "۵۴",
      change: "+۴.۳٪",
      positive: true,
      icon: Building2,
      color: "bg-teal-50 text-teal-600",
    },
    {
      title: "مجموع تراکنش‌ها",
      value: "۸۴۵",
      change: "-۲.۱٪",
      positive: false,
      icon: Wallet,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  const chartData = [
    { name: "فروردین", requests: 120 },
    { name: "اردیبهشت", requests: 180 },
    { name: "خرداد", requests: 150 },
    { name: "تیر", requests: 250 },
    { name: "مرداد", requests: 210 },
    { name: "شهریور", requests: 320 },
    { name: "مهر", requests: 280 },
    { name: "آبان", requests: 390 },
    { name: "آذر", requests: 350 },
    { name: "دی", requests: 450 },
  ];

  const statusData = [
    { name: "تایید شده", value: 65, color: "#0D9488" },
    { name: "در انتظار", value: 25, color: "#F59E0B" },
    { name: "رد شده", value: 10, color: "#EF4444" },
  ];

  const requests = [
    {
      id: "#1024",
      user: "علی محمدی",
      company: "شرکت پارس",
      amount: "۱۲۵,۰۰۰,۰۰۰",
      status: "تایید شده",
      type: "success",
    },
    {
      id: "#1023",
      user: "رضا احمدی",
      company: "شرکت آریا",
      amount: "۸۵,۰۰۰,۰۰۰",
      status: "در انتظار",
      type: "pending",
    },
    {
      id: "#1022",
      user: "مهدی کریمی",
      company: "شرکت سپهر",
      amount: "۲۴۰,۰۰۰,۰۰۰",
      status: "رد شده",
      type: "rejected",
    },
    {
      id: "#1021",
      user: "حسین رضایی",
      company: "شرکت نوین",
      amount: "۶۰,۰۰۰,۰۰۰",
      status: "تایید شده",
      type: "success",
    },
  ];

  return (
    <div dir="rtl" className="p-6 bg-slate-50 min-h-screen">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-xl font-bold text-slate-800">داشبورد</h1>
          <p className="text-sm text-slate-400 mt-1">
            خوش آمدید! وضعیت کلی سیستم را مشاهده کنید.
          </p>
        </div>

        <div className="text-xs text-slate-500 bg-white border border-slate-200 rounded-xl px-4 py-2">
          آخرین به‌روزرسانی: امروز
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
        {stats.map((item) => {
          const Icon = item.icon;
          const Trend = item.positive ? TrendingUp : TrendingDown;

          return (
            <div
              key={item.title}
              className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.color}`}
                >
                  <Icon size={21} />
                </div>

                <span
                  className={`flex items-center gap-1 text-xs font-semibold ${item.positive ? "text-emerald-600" : "text-red-500"}`}
                >
                  <Trend size={14} />
                  {item.change}
                </span>
              </div>

              <p className="text-sm text-slate-500 mt-5">{item.title}</p>

              <h2 className="text-2xl font-bold text-slate-800 mt-2">
                {item.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-6">
        {/* Area Chart */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-slate-800">روند درخواست‌ها</h3>
              <p className="text-xs text-slate-400 mt-1">
                تعداد درخواست‌ها در ماه‌های اخیر
              </p>
            </div>

            <button className="text-xs text-slate-500 border border-slate-200 rounded-lg px-3 py-2">
              ۱۰ ماه اخیر
            </button>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient
                    id="requestGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#0D9488" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#0D9488" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#F1F5F9"
                />

                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#94A3B8" }}
                />

                <YAxis
                  orientation="right"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#94A3B8" }}
                />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="requests"
                  stroke="#0D9488"
                  strokeWidth={3}
                  fill="url(#requestGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <h3 className="font-bold text-slate-800">وضعیت درخواست‌ها</h3>

          <p className="text-xs text-slate-400 mt-1">
            توزیع درخواست‌های ثبت شده
          </p>

          <div className="h-52 relative mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={62}
                  outerRadius={85}
                  paddingAngle={4}
                  stroke="none"
                >
                  {statusData.map((item) => (
                    <Cell key={item.name} fill={item.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold text-slate-800">۱,۲۴۸</span>
              <span className="text-xs text-slate-400">کل درخواست‌ها</span>
            </div>
          </div>

          <div className="space-y-4 mt-2">
            {statusData.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between text-sm"
              >
                <div className="flex items-center gap-2 text-slate-600">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.name}
                </div>

                <span className="font-semibold text-slate-700">
                  {item.value}٪
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Requests */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-5 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-800">آخرین درخواست‌ها</h3>
            <p className="text-xs text-slate-400 mt-1">
              آخرین درخواست‌های ثبت شده در سیستم
            </p>
          </div>

          <button className="flex items-center gap-2 text-sm text-teal-700 font-semibold hover:text-teal-800">
            مشاهده همه
            <ArrowUpLeft size={16} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right whitespace-nowrap">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">شناسه</th>
                <th className="px-5 py-4 font-medium">کاربر</th>
                <th className="px-5 py-4 font-medium">شرکت</th>
                <th className="px-5 py-4 font-medium">مبلغ (ریال)</th>
                <th className="px-5 py-4 font-medium">وضعیت</th>
                <th className="px-5 py-4 font-medium">عملیات</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {requests.map((request) => (
                <tr
                  key={request.id}
                  className="hover:bg-slate-50 transition-colors"
                >
                  <td className="px-5 py-4 text-slate-500">{request.id}</td>

                  <td className="px-5 py-4 font-medium text-slate-700">
                    {request.user}
                  </td>

                  <td className="px-5 py-4 text-slate-500">
                    {request.company}
                  </td>

                  <td className="px-5 py-4 font-semibold text-slate-700">
                    {request.amount}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                        request.type === "success"
                          ? "bg-emerald-50 text-emerald-600"
                          : request.type === "pending"
                            ? "bg-amber-50 text-amber-600"
                            : "bg-red-50 text-red-600"
                      }`}
                    >
                      {request.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <button className="text-slate-400 hover:text-slate-700">
                      <MoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Index;
