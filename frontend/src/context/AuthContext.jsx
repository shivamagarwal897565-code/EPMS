import {
  createContext,
  useState
} from "react";

export const AuthContext =
  createContext();

export const AuthProvider = ({
  children
}) => {

  let storedUser = null;

  try {

    storedUser = JSON.parse(
      localStorage.getItem(
        "user"
      )
    );

  } catch {

    storedUser = null;

  }

  const [user, setUser] =
    useState(storedUser);

  const login = (data) => {

    localStorage.setItem(
      "token",
      data.token
    );

    localStorage.setItem(
      "user",
      JSON.stringify(
        data.user
      )
    );

    setUser(data.user);

  };

  const logout = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );

    setUser(null);

  };

  const updateUser = (
    updatedUser
  ) => {

    localStorage.setItem(
      "user",
      JSON.stringify(
        updatedUser
      )
    );

    setUser(updatedUser);

  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        updateUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );

};