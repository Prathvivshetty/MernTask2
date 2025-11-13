import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Home() {
  const [me, setMe] = useState(null);
  const nav = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/auth/me");
        setMe(res.data);
      } catch {
        localStorage.removeItem("token");
        nav("/", { replace: true });
      }
    })();
  }, [nav]);

  const logout = () => {
    localStorage.removeItem("token");
    nav("/", { replace: true });
  };

  return (
    <div className="home">
      <h2>Welcome to the Dashboard </h2>
      {me ? <p>Hello, <b>{me.username}</b> 👋</p> : <p>Loading...</p>}
      <button onClick={logout}>Logout</button>
    </div>
  );
}
