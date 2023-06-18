import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";
import JwtService from "@/core/services/JwtService";

export interface User {
  name: string;
  surname: string;
  email: string;
  password: string;
  token: string;
}

export const useAuthStore = defineStore("auth", () => {
  const errors = ref({});
  const user = ref<User>({} as User);
  const isAuthenticated = ref(!!JwtService.getToken());

  function setSanctumCSRFCookie() {
    ApiService.get("sanctum/csrf-cookie")
      .then(() => {})
      .catch(() => {});
  }

  function setAuth(authUser: User) {
    isAuthenticated.value = true;
    user.value = authUser;
    errors.value = {};
    JwtService.saveToken(user.value.token);
  }

  function setError(error: any) {
    errors.value = { ...error };
  }

  function purgeAuth() {
    isAuthenticated.value = false;
    user.value = {} as User;
    errors.value = [];
    JwtService.destroyToken();
  }

  function login(credentials: User) {
    return ApiService.post("admin/login", credentials)
      .then(({ data }) => {
        setAuth(data.user);
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function logout() {
    ApiService.get("admin/logout")
      .then(() => {
        purgeAuth();
        setTimeout(() => {
          window.location.href = window.location.origin + "/#/login";
          window.location.reload();
        }, 1000);
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function verifyAuth() {
    if (JwtService.getToken()) {
      ApiService.setHeader();
      ApiService.get("admin/do-verify")
        .then(({ data }) => {
          setAuth(data.data);
        })
        .catch(({ response }) => {
          setError(response.data.errors);
          purgeAuth();
        });
    } else {
      purgeAuth();
    }
  }

  return {
    errors,
    user,
    isAuthenticated,
    login,
    logout,
    purgeAuth,
    verifyAuth,
    setSanctumCSRFCookie,
  };
});
