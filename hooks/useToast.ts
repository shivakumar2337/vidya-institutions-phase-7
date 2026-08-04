"use client";

import { useState } from "react";

export function useToast() {

  const [message, setMessage] = useState("");

  const [type, setType] =
    useState<"success" | "error">("success");

  function showSuccess(text: string) {

    setMessage(text);

    setType("success");

    setTimeout(() => {

      setMessage("");

    }, 3000);

  }

  function showError(text: string) {

    setMessage(text);

    setType("error");

    setTimeout(() => {

      setMessage("");

    }, 3000);

  }

  return {

    message,

    type,

    showSuccess,

    showError,

  };

}