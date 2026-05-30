import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function scrollPageTop(behavior = "smooth") {
  if (typeof window === "undefined") return;
  window.requestAnimationFrame(() => {
    window.scrollTo({ top: 0, behavior });
  });
}

export default function useRouteActions() {
  const navigate = useNavigate();
  const location = useLocation();

  const goHome = useCallback(
    (options = {}) => {
      const { behavior = "smooth", replace = false } = options;

      if (location.pathname === "/") {
        scrollPageTop(behavior);
        return;
      }

      navigate("/", { replace });
      scrollPageTop(behavior);
    },
    [location.pathname, navigate]
  );

  const goBack = useCallback(
    (fallbackPath = "/") => {
      const canUseHistory =
        typeof window !== "undefined" &&
        window.history.length > 1 &&
        window.history.state &&
        typeof window.history.state.idx === "number" &&
        window.history.state.idx > 0;

      if (canUseHistory) {
        navigate(-1);
        return;
      }

      if (fallbackPath === "/") {
        goHome();
        return;
      }

      navigate(fallbackPath);
      scrollPageTop();
    },
    [goHome, navigate]
  );

  const goTo = useCallback(
    (path, options = {}) => {
      const { replace = false, behavior = "smooth" } = options;
      navigate(path, { replace });
      scrollPageTop(behavior);
    },
    [navigate]
  );

  return {
    goBack,
    goHome,
    goTo,
  };
}
