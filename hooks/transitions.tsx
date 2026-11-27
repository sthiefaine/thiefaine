"use client";
import { useState, useCallback } from "react";
import { flushSync } from "react-dom";

const useOpen = () => {
  const [status, setStatus] = useState("closed");

  const open = useCallback(() => {
    if (document.startViewTransition) {
      document.startViewTransition(() => {
        flushSync(() => {
          setStatus("opened");
        });
      });
    } else {
      setStatus("opened");
    }
  }, []);

  return [status, open] as const;
};

export default useOpen;
