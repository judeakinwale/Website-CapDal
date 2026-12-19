"use client";
import React, { useEffect } from "react";
import {
  DEFAULT_AUTHENTICATED_ROUTE,
  DEFAULT_UNAUTHENTICATED_ROUTE,
} from "@/constants/routes";
import { useCreateItem, useGetItem } from "@/lib/reactQuery/api";
import { getLocalStorage } from "@/utils";
import {
  LoginPayload,
  LoginResponse,
  RegisterPayload,
  User,
} from "@/types/user";
import { errorAlert, successAlert, tryParse, tryStringify } from "@/utils";
import { useRouter } from "next/navigation";

interface AuthContextProps {
  isAuthenticated: boolean;
  isCheckingAuth?: boolean;
  user?: User;
  login: (payload: LoginPayload) => void;
  register: (payload: RegisterPayload) => void;
  logout: () => void;
  refetchUser?: () => void;
}

const AuthContext = React.createContext<AuthContextProps>({
  isAuthenticated: false,
  isCheckingAuth: false,
  user: undefined,
  login: () => {},
  register: () => {},
  logout: () => {},
  refetchUser: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const router = useRouter();
  const storage = getLocalStorage();
  const storedUser = tryParse<User>(storage?.getItem("user") as string);

  const {
    data: me = storedUser,
    refetch,
    isFetching,
  } = useGetItem<User>("/auth/me");

  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [user, setUser] = React.useState<User | undefined>(me);

  const { mutateAsync: loginAsync, isPending } = useCreateItem<LoginResponse>(
    "/auth/login",
    false,
  );
  const { mutateAsync: registerAsync, isPending: isRegisterPending } =
    useCreateItem<LoginResponse>("/auth/register", false);

  const login = (payload: LoginPayload) => {
    loginAsync(payload, {
      onSuccess: (data: LoginResponse) => {
        const expiresIn = data.tokenExpiresAt
          ? data.tokenExpiresAt - Math.floor(Date.now() / 1000)
          : 86400; // Calculate max-age in seconds with 1 day default

        // document.cookie = `access_token=${data.token}; path=/; SameSite=Lax; Secure; max-age=${expiresIn}`;
        document.cookie = `access_token=${data.token}; path=/; SameSite=Lax; max-age=${expiresIn}`;

        successAlert("Login successful! Redirecting...");
        router.push(DEFAULT_AUTHENTICATED_ROUTE);

        storage?.setItem("token", data.token);

        // setIsAuthenticated(true);
        // const cleanedUser = { ...data };
        // delete (cleanedUser as Partial<LoginResponse>).token;
        // delete cleanedUser.tokenExpiresAt;
        // delete cleanedUser.password;
        // setUser(cleanedUser);

        refetch().then(({ data }) => {
          if (data) {
            setIsAuthenticated(true);
            setUser(data);
            // if (!isAuthenticated) setIsAuthenticated(true);
            // if (data.id && user?.id !== data.id) setUser(data);
            storage?.setItem("user", tryStringify(data)!);
          }
        });
      },
      onError: (error: Error) => {
        errorAlert(error.message || "Login failed. Please try again.");
      },
    });
  };

  // ? almost identical to login
  const register = (payload: RegisterPayload) => {
    registerAsync(payload, {
      onSuccess: (data: LoginResponse) => {
        const expiresIn = data.tokenExpiresAt
          ? data.tokenExpiresAt - Math.floor(Date.now() / 1000)
          : 86400; // Calculate max-age in seconds with 1 day default

        // document.cookie = `access_token=${data.token}; path=/; SameSite=Lax; Secure; max-age=${expiresIn}`;
        document.cookie = `access_token=${data.token}; path=/; SameSite=Lax; max-age=${expiresIn}`;

        router.push(DEFAULT_AUTHENTICATED_ROUTE);
        successAlert("Login successful! Redirecting...");

        storage?.setItem("token", data.token);

        refetch().then(({ data }) => {
          if (data) {
            setIsAuthenticated(true);
            setUser(data);
            storage?.setItem("user", tryStringify(data)!);
          }
        });
      },
      onError: (error: Error) => {
        errorAlert(error.message || "Login failed. Please try again.");
      },
    });
  };

  // TODO: simplify this and the useEffect
  const logout = () => {
    setIsAuthenticated(false);
    setUser(undefined);
    document.cookie =
      "access_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax";

    storage?.removeItem("user");
    storage?.removeItem("token");

    router.push(DEFAULT_UNAUTHENTICATED_ROUTE);
  };

  useEffect(() => {
    // if (isFetching) return;
    if (user && isFetching) {
      // if (me && isFetching) {
      setIsAuthenticated(true);
      return;
    }

    if (!me && !user && !isFetching) {
      setIsAuthenticated(false);
      return;
    }

    if (!user && !isAuthenticated && !isFetching) {
      setIsAuthenticated(false);
      return;
    }

    if (isFetching) return;

    if (user && user.id !== me.id) setUser(me);
    if (!isAuthenticated) setIsAuthenticated(true);
  }, [me, user, isFetching]);

  console.log({ isAuthenticated, me, user, isFetching });

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isCheckingAuth: isFetching,
        user,
        login,
        register,
        logout,
        refetchUser: refetch,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => React.useContext(AuthContext);
