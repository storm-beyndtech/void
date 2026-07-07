"use client";

import { useEffect, useState } from "react";
import {
  fallbackPlatformSnapshot,
  type PlatformSnapshot,
} from "@/lib/platform/live-snapshot";

export function usePlatformSnapshot() {
  const [snapshot, setSnapshot] = useState<PlatformSnapshot>(
    fallbackPlatformSnapshot,
  );
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const response = await fetch("/api/platform/snapshot", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Snapshot request failed.");
        }

        const nextSnapshot = (await response.json()) as PlatformSnapshot;

        if (active) {
          setSnapshot(nextSnapshot);
          setStatus("ready");
        }
      } catch {
        if (active) {
          setStatus("error");
        }
      }
    };

    load();
    const interval = window.setInterval(load, 60000);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  return { snapshot, status };
}
