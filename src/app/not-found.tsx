"use client";

import { useRouter } from "next/navigation";
import { ErrorScreen } from "@/components/ErrorScreen";
import { NOT_FOUND } from "@/components/error-messages";

/** Shown for any address that doesn't exist. */
export default function NotFound() {
  const router = useRouter();
  return <ErrorScreen {...NOT_FOUND} onFix={() => router.push("/")} />;
}
