import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { scrollToId } from "./scroll";

// Scrolls to a home-page section, navigating home first when on another page.
export const useGoTo = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return useCallback(
    (id) => {
      if (pathname === "/") scrollToId(id);
      else navigate("/", { state: { scrollTo: id } });
    },
    [navigate, pathname]
  );
};
