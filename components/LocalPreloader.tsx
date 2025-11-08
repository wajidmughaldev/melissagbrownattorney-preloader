"use client";

import { useEffect, useState } from "react";

export default function LocalPreloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Hide preloader when initial page load completes
    const onLoad = () => setHidden(true);

    if (document.readyState === "complete") {
      onLoad();
    } else {
      window.addEventListener("load", onLoad);
      return () => window.removeEventListener("load", onLoad);
    }
  }, []);

  return (
    <div className={`preloader ${hidden ? "preloader--hidden" : ""}`} aria-hidden="true">
      <img
        src="/images/a4ec93c1-2ab5-4dea-b730-04ca2cbee21e.png"
        alt="Loading"
        className="preloader__image"
        draggable={false}
      />
    </div>
  );
}
