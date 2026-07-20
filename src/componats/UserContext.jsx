 import { createContext, useEffect, useRef, useState } from "react";
import api from "../api";

export const UserContext = createContext();

const IDLE_TIME = 30 * 60 * 1000; // Testing: 1 minute
// Production:
// const IDLE_TIME = 30 * 60 * 1000;

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const timerRef = useRef(null);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("lastActivity");

    setUser(null);

    window.location.href = "/";
  };

  const resetTimer = () => {
    localStorage.setItem("lastActivity", Date.now().toString());

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
     // alert("Session expired due to inactivity.");
      logout();
    }, IDLE_TIME);
  };

  const loadUser = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    // Check previous inactivity (refresh ke baad bhi)
    const lastActivity = localStorage.getItem("lastActivity");

    if (
      lastActivity &&
      Date.now() - Number(lastActivity) > IDLE_TIME
    ) {
      logout();
      return;
    }

    try {
      const res = await api.get("UserDetails/Index", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = res.data;

      if (data.success) {
        setUser(data.data[0]);
        resetTimer();
      } else {
        setUser(null);
      }
    } catch (err) {
      console.log(err);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  useEffect(() => {
    const events = [
      "mousemove",
      "mousedown",
      "click",
      "keydown",
      "scroll",
      "touchstart",
    ];

    events.forEach((event) => {
      window.addEventListener(event, resetTimer);
    });

    resetTimer();

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      events.forEach((event) => {
        window.removeEventListener(event, resetTimer);
      });
    };
  }, []);

  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === "token") {
        if (!localStorage.getItem("token")) {
          logout();
        }
      }
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        loadUser,
        logout,
        loading,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};