import axios from "axios";
import { deleteCookie, getCookie, setCookie } from "cookies-next";

const url = process.env.NEXT_PUBLIC_BACKEND_URL;

type LoginResponse = {
  access: string;
  refresh: string;
};

export async function login(email: string, password: string) {
  const response = await axios.post<LoginResponse>(
    `${url}/api/v1/auth/login/`,
    { email, password },
    {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    }
  );

  const { access, refresh } = response.data;

  setCookie("access", access, { path: "/" });
  setCookie("refresh", refresh, { path: "/" });

  return response.data;
}

export async function refreshAccessToken() {
  const refresh = getCookie("refresh");

  if (!refresh) {
    throw new Error("Refresh token não encontrado.");
  }

  const response = await axios.post<{ access: string }>(
    `${url}/api/v1/auth/login/refresh/`,
    { refresh },
    {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    }
  );

  setCookie("access", response.data.access, { path: "/" });

  return response.data.access;
}

export function logout() {
  deleteCookie("access");
  deleteCookie("refresh");
}