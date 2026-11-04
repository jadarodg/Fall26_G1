import { useEffect, useRef, useState } from "react";

// Small "Coming soon" style message.
//   const { toast, show } = useToast();
//   show("Coming soon");   and render {toast} somewhere in your screen
export default function useToast() {
  const [message, setMessage] = useState("");
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  function show(text) {
    setMessage(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 1800);
  }

  const toast = (
    <div
      className={`toast${message ? " is-visible" : ""}`}
      role="status"
      aria-live="polite"
    >
      {message}
    </div>
  );

  return { toast, show };
}
