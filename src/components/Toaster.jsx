import React, { useEffect, useState } from "react";
import { onToast } from "../lib/toast";

const DURATION = 2400;

const Toaster = () => {
  const [current, setCurrent] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => onToast((t) => {
    setCurrent(t);
    setVisible(true);
  }), []);

  useEffect(() => {
    if (!visible) return undefined;
    const id = setTimeout(() => setVisible(false), DURATION);
    return () => clearTimeout(id);
  }, [visible, current]);

  return (
    <div className={`toast toast-${current?.tone ?? "success"} ${visible ? "show" : ""}`} role="status" aria-live="polite">
      {current && (
        <>
          <span className="toast-icon"><i key={current.id} className={current.icon} aria-hidden="true"></i></span>
          {current.message}
          <span key={`bar-${current.id}`} className="toast-timer" aria-hidden="true"></span>
        </>
      )}
    </div>
  );
};

export default Toaster;
