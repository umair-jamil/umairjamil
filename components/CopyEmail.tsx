"use client";

import { useRef, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const emailRef = useRef<HTMLAnchorElement>(null);
  const [label, setLabel] = useState("Copy email");

  function resetLabel() {
    setLabel("Copied");
    setTimeout(() => setLabel("Copy email"), 1500);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      resetLabel();
    } catch {
      const range = document.createRange();
      if (emailRef.current) {
        range.selectNodeContents(emailRef.current);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setLabel("Selected");
    }
  }

  return (
    <div className="mail">
      <a id="email" ref={emailRef} href={`mailto:${email}`}>
        {email}
      </a>
      <button id="copy" type="button" onClick={handleCopy}>
        {label}
      </button>
    </div>
  );
}
