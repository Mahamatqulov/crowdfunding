import { makeAutoObservable, runInAction } from "mobx";
import API from "@/shared/api";
import { cookies } from "@/shared/lib/cookies";

export interface User {
  email: string;
  email_verified: boolean;
  fullname: string;
  id: string;
}

class AuthStore {
  user: User | null = null;
  isLoading = false;
  error: string | null = null;
  isAuthenticated = false;

  constructor() {
    makeAutoObservable(this);
    this.initializeAuth();
  }

  private async initializeAuth() {
    console.log("initializeAuth");

    this.isLoading = true;
    const token = cookies.get("access_token");
    console.log("token", token);

    if (token) {
      try {
        const response = await API.get("users/info");

        if (response.status === 401) {
        }
        if (response.status === 200) {
          runInAction(() => {
            this.user = response.data.data;
            this.isAuthenticated = true;
          });
        }
      } catch (error) {
        this.isLoading = false;
        console.error(error);
      }

      // await this.validateToken(token);
    }
    this.isLoading = false;
  }

  login = async (email: string, password: string) => {
    runInAction(() => {
      this.isLoading = true;
      this.error = null;
    });

    try {
      const response = await API.post(
        "auth/login",
        { email, password },
        {
          withCredentials: true,
        }
      );

      if (!response.data.status) {
        throw new Error(response.data.message);
      }

      const { data, tokens } = response.data;
      cookies.set("access_token", tokens.access_token);

      runInAction(() => {
        this.user = data;
        this.isAuthenticated = true;
      });

      return true;
    } catch (error) {
      runInAction(() => {
        this.error = error instanceof Error ? error.message : "Login failed";
        this.isAuthenticated = false;
        localStorage.removeItem("userToken");
      });
      return false;
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  };
  logout() {
    this.user = null;
    this.isAuthenticated = false;
    localStorage.removeItem("userToken");
  }
  refreshToken = async () => {
    try {
      // Автоматически отправит HTTP-only cookie с refresh_token
      const response = await API.post(
        "auth/refresh-token",
        {},
        {
          withCredentials: true,
        }
      );

      const { access_token } = response.data;
      cookies.set("access_token", access_token);
      return true;
    } catch (error) {
      console.error(error);
      runInAction(() => {
        this.isAuthenticated = false;
        this.user = null;
      });
      cookies.remove("access_token");
      return false;
    }
  };
}

export const authStore = new AuthStore();
