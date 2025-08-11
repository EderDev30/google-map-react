import { Routes, Route } from "react-router-dom";
import { DispatchPage } from "./pages/DispatchPage";
import { ClientPage } from "./pages/ClientPage";
import { Home } from "./pages/Home";
import DrawerAppBar from "./components/drawer-appbar/DrawerAppBar";
import { useEffect } from "react";

export const App = () => {
  // This hook is listening an event that came from the Iframe
  useEffect(() => {
    const handler = (ev: MessageEvent<{ type: string; message: string }>) => {
      if (typeof ev.data !== "object") return;
      if (!ev.data.type) return;
      if (ev.data.type !== "iframe-google-map-test-data") return;
      if (!ev.data.message) return;
      const data = JSON.parse(ev.data.message);
      localStorage.setItem("idCia", data.idCia);
      localStorage.setItem("idOfi", data.idOfi);
    };

    window.addEventListener("message", handler);

    // Don't forget to remove addEventListener
    return () => window.removeEventListener("message", handler);
  }, []);

  return (
    <DrawerAppBar>
      <Routes>
        <Route path="/" element={<ClientPage />} />
        <Route path="/dispatch" element={<DispatchPage />} />
        {/* <Route path="/client" element={<ClientPage />} /> */}
      </Routes>
    </DrawerAppBar>
  );
};
