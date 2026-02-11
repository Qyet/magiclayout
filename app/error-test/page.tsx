"use client"

import { useEffect } from "react";

export default function ErrorTestPage() {
  useEffect(() => {
    throw new Error("Test error triggered from error-test page");
  }, []);

  return null;
}
