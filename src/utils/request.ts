import axios from "axios";
import { getServerSession } from "next-auth";
import { getSession as getClientSession, signOut } from "next-auth/react";
import toast from "react-hot-toast";
import { getClientAccessToken } from "@/libs/session-client";
import { authOptions } from "@/libs/auth-options";
import qs from "qs";

const service = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE,
  withCredentials: true,
});

// 🟡 REQUEST INTERCEPTOR
service.interceptors.request.use(
  async (config: any) => {
    let token: string | null = null;
    let userId: string | null = null;

    // 🔄 Get auth details
    if (typeof window === "undefined") {
      const session: any = await getServerSession(authOptions as any);
      token = session?.user?.accessToken || null;
      userId = session?.user?.id || null;
    } else {
      token = await getClientAccessToken();
      const session: any = await getClientSession();
      userId = session?.user?.id || null;
    }

    // 🔐 Set Bearer token
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      };
    }

    // 👤 Add createdBy / updatedBy
    if (userId && config.data) {
      if (config.method === "post") {
        config.data.createdBy = userId;
      } else if (config.method === "patch") {
        config.data.updatedBy = userId;
      }
    }

    // 🧠 CUSTOM PARAM SERIALIZER (for GET filters)
    if (config.method === "get" && config.params && config.params.filter) {
      config.paramsSerializer = (params: any) =>
        qs.stringify(params, { arrayFormat: "repeat" });
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// 🔴 RESPONSE INTERCEPTOR
service.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const msg =
      error?.response?.data?.message ||
      "Something went wrong. Please try again.";

    if (typeof window !== "undefined") {
      toast.error(msg);
      if (error?.response?.status === 401) {
        signOut({
          callbackUrl: `${window.location.origin}`,
        });
      }
    }

    return Promise.reject(error?.response?.data || msg);
  }
);

export default service;
