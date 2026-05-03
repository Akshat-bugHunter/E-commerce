import React from "react";
import React, { createContext, useContext, useState, useEffect } from "react";

function Authcontext() {
  const Authcontext = createContext();

  export const authProvider = ({ children }) => {
    const [user, setUser] = useState(null);
  };

  useEffect(() => {
    const storage = JSON.parse(localStorage.getItem("session"));
    if (storage) {
      setUser(storage);
    }
  }, []);

  const login = (username, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const found = users.find(
      (user) => user.username === username && user.password === password,
    );

    if (!found) {
      throw new Error("Invalid credentials");
    }
    localStorage.setItem("session", JSON.stringify(found));
    setUser(found);
  };

  const signup = (data) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some((u) => u.username === data.username)) {
      throw new Error("User already exists");
    }

    users.push(data);
    localStorage.setItem("users", JSON.stringify(users));
  };
  
   const logout = () => {
    localStorage.removeItem("session");
    setUser(null);
  };

  return <div>
   <Authcontext.Provider value={{ user, login, signup, logout }}>
      {children}
    </Authcontext.Provider>
  </div>;
}
export default Authcontext;
