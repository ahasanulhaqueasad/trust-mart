import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const AnalyticsTracker = () => {
  const location = useLocation();
  const lastTrackedKey = useRef(null);

  const { pathname, search, key } = location;

  useEffect(() => {
    if (lastTrackedKey.current === key) {
      return;
    }

    lastTrackedKey.current = key;

    // Check Google Analytics availability
    if (typeof window.gtag !== "function") {
      return;
    }

    const pagePath = pathname + search;

    window.gtag("event", "page_view", {
      page_path: pagePath,
      page_location: window.location.origin + pagePath,
      page_title: document.title,
    });
  }, [key, pathname, search]);

  return null;
};

export default AnalyticsTracker;
