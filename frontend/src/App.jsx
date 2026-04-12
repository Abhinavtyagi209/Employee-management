import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import socket from "./socket2";// ✅ same shared socket
import ScrollToTop from "./components/ScrollToTop";

function App() {

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user?.id) {
      if (!socket.connected) {
        // ✅ connect first, then join after confirm connected
        socket.connect();
        socket.once("connect", () => {
          socket.emit("join", user.id);
          console.log("✅ Rejoined room on refresh:", user.id);
        });
      } else {
        // ✅ already connected (rare but safe)
        socket.emit("join", user.id);
      }
    }
  }, []);

  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
      <ScrollToTop/>
    </div>
  );
}

export default App;