/* eslint-disable eqeqeq */
import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";
import JwtService from "@/core/services/JwtService";
import AdminUserLoginService from "@/services/auth/AdminUserLoginService";
import { useRouter } from "vue-router";

export interface AdminUser {
  name: string;
  surname: string;
  email: string;
  password: string;
  token: string;
}

export const useAuthStore = defineStore("auth", () => {
  const token = ref("");
  const errors = ref([]);
  const user = ref<AdminUser>({} as AdminUser);
  const router = useRouter();
  const jwtService = JwtService;
  const adminLogin = new AdminUserLoginService();
  const isAuthenticated = ref(!!jwtService.getToken());

  const setSanctumCSRFCookie = () => {
    ApiService.get("sanctum/csrf-cookie")
      .then(() => {})
      .catch(() => {});
  };

  const setAuth = (authUser: AdminUser) => {
    isAuthenticated.value = true;
    user.value = authUser;
    errors.value = [];
    token.value = user.value.token;
    jwtService.saveToken(user.value, token.value);
  };

  const setError = (error: any) => {
    errors.value = error;
  };

  const purgeAuth = () => {
    isAuthenticated.value = false;
    user.value = {} as AdminUser;
    errors.value = [];
    jwtService.destroyToken();
  };

  const login = (credentials: AdminUser) => {
    adminLogin
      .checkLoginUser(credentials)
      .then(({ data }) => {
        setAuth(data.user);
        router.push({ name: "dashboard" });
      })
      .catch(({ response }) => {
        console.log(response);

        // setError(response.data.errors);
        // setTimeout(() => {
        //   errors.value = [];
        // }, 10000);
      });
  };

  const logout = () => {
    adminLogin
      .logout()
      .then(() => {
        purgeAuth();

        setTimeout(() => {
          router.push({ name: "login" });
          window.location.reload();
        }, 1000);
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  };

  const verifyAuth = () => {
    if (jwtService.getToken()) {
      adminLogin
        .doVerify()
        .then(({ data }) => {
          if (data.status == "OK") setAuth(data.data);

          if (data.status == "Unauthorized") {
            purgeAuth();
            setTimeout(() => {
              router.push({ name: "login" });
              window.location.reload();
            }, 1000);
          }
        })
        .catch(({ response }) => {
          setError(response.data.errors);
          purgeAuth();
        });
    } else {
      purgeAuth();
    }
  };

  return {
    errors,
    user,
    isAuthenticated,
    login,
    logout,
    setAuth,
    purgeAuth,
    setError,
    verifyAuth,
    setSanctumCSRFCookie,
  };
});
