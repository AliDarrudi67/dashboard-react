import { environment } from "../config/environment";

const request = async (url, options = {}) => {
  const { auth = true, params = {}, headers = {}, ...fetchOptions } = options;

  const token = localStorage.getItem("token");

  // ساخت آدرس
  const fullUrl = new URL(environment.baseUrl + url);

  // پارامترهای درخواست
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      fullUrl.searchParams.append(key, value);
    }
  });

  // ارسال توکن
  if (auth && token) {
    fullUrl.searchParams.set("token", token);
  }

  // تنظیم هدرها
  const requestHeaders = {
    ...headers,
  };

  // فقط برای درخواست‌هایی که Body دارند
  // و FormData نیستند، Content-Type تنظیم شود.
  if (
    fetchOptions.body !== undefined &&
    fetchOptions.body !== null &&
    !(fetchOptions.body instanceof FormData)
  ) {
    requestHeaders["Content-Type"] = "application/json";
  }

  const response = await fetch(fullUrl.toString(), {
    ...fetchOptions,
    headers: requestHeaders,
  });

  // دریافت پاسخ
  const responseText = await response.text();

  let data;

  try {
    data = responseText ? JSON.parse(responseText) : {};
  } catch {
    throw new Error("پاسخ سرور معتبر نیست");
  }

  if (!response.ok) {
    throw new Error(data.error || "خطا در ارتباط با سرور");
  }

  return data;
};

const api = {
  get: (url, params = {}, options = {}) =>
    request(url, {
      ...options,
      params,
      method: "GET",
    }),

  post: (url, body = {}, options = {}) =>
    request(url, {
      ...options,
      method: "POST",
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),

  put: (url, body = {}, options = {}) =>
    request(url, {
      ...options,
      method: "PUT",
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),

  delete: (url, params = {}, options = {}) =>
    request(url, {
      ...options,
      params,
      method: "DELETE",
    }),
};

export default api;
