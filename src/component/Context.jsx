import React, { createContext } from "react";

export const UserContext = createContext();

export default function Context({ children }) {
  const user = {
    name: "rabab",
  };

  return (
    <UserContext.Provider value={user}>
      {children}
    </UserContext.Provider>
  );
}