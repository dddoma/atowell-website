"use client";

import { useState } from "react";
import styles from "./MoisturizerGuide.module.css";

export default function MoisturizerLinkCopy({ url }: { url: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <button type="button" className={`button secondary ${styles.copy}`} onClick={copy} aria-label="보습제 사용법 링크 복사">
        링크 복사
      </button>
      <span role="status" className={styles.status}>
        {status === "copied" ? "링크를 복사했습니다. 문자에 붙여넣으세요." : status === "error" ? "자동 복사가 되지 않았습니다. 아래 주소를 복사하세요." : ""}
      </span>
      {status === "error" && <input className={styles.fallback} aria-label="보습제 사용법 주소" readOnly value={url} onFocus={(event) => event.currentTarget.select()} />}
    </>
  );
}
