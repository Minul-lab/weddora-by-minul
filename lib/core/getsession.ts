import "server-only";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export const getServerSession = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return session;
};
export const getToken = async () => {
  const session = await getServerSession();
  if(!session || !session.session.token) {
    redirect("/sign-in");
  }
  return session.session.token;

}
export const authFetch = async (
  url: string,
  options: RequestInit = {}
) => {
  const token = await getToken();

  const response = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });

  return response;
};

export const protectedMutation = async (api:string, method: string, body?: any) => {
  const token = await getToken();
  const res = await fetch(api, {
    method:method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: body ? JSON.stringify(body) : null,
  });
  return res;
};
export const requireRole = async (role: string) => {
  const session = await getServerSession();
  const userRole = role === "admin" ? session?.user.role : session?.user.accountType ?? session?.user.role;
  if (!session || userRole !== role) {
    redirect("/unauthorized");
  }
};
