import { useEffect, useState } from "react";
import { ArrowLeft, ChevronLeft, House } from "lucide-react";
import { useLocation } from "react-router-dom";
import useRouteActions from "../hooks/useRouteActions";

export default function RouteAssist() {
  const location = useLocation();
  const { goBack, goHome } = useRouteActions();
  const [hideForFooterZone, setHideForFooterZone] = useState(false);

  const hiddenRoutes = ["/", "/auth", "/otp", "/payment", "/dashboard", "/donate"];
  const shouldHide =
    hiddenRoutes.includes(location.pathname) || location.pathname.startsWith("/admin");

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const viewportHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const footerZoneReached = scrollTop + viewportHeight >= documentHeight - 220;
      setHideForFooterZone(footerZoneReached && scrollTop > 320);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  if (shouldHide || hideForFooterZone) return null;

  return (
    <div className="route-assist" aria-label="Page navigation shortcuts">
      <button
        type="button"
        className="route-assist__btn route-assist__btn--ghost"
        onClick={() => goBack("/")}
        aria-label="Go back"
        title="Go back"
      >
        <span className="route-assist__icon route-assist__icon--desktop" aria-hidden="true">
          <ArrowLeft size={18} />
        </span>
        <span className="route-assist__icon route-assist__icon--mobile" aria-hidden="true">
          <ChevronLeft size={18} />
        </span>
        <span className="route-assist__label">Back</span>
      </button>
      <button
        type="button"
        className="route-assist__btn route-assist__btn--home"
        onClick={() => goHome()}
        aria-label="Go to home"
        title="Go to home"
      >
        <House size={18} aria-hidden="true" />
        <span className="route-assist__label">Home</span>
      </button>
    </div>
  );
}
