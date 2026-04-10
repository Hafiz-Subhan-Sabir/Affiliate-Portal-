"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AffiliatePortal from "@/components/affiliate-portal";

type UserSession = {
  display_name: string;
  referral_ids: {
    complete: string;
    single: string;
    exclusive: string;
  };
};

export default function DashboardPage() {
  const router = useRouter();
  const [session, setSession] = useState<UserSession | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = window.localStorage.getItem("affiliate_token");
    const raw = window.localStorage.getItem("affiliate_user");
    if (!token || !raw) {
      router.replace("/login");
      return;
    }
    try {
      const parsed = JSON.parse(raw) as UserSession;
      if (!parsed?.referral_ids?.complete) throw new Error("Invalid session");
      setSession(parsed);
    } catch {
      window.localStorage.removeItem("affiliate_token");
      window.localStorage.removeItem("affiliate_user");
      router.replace("/login");
      return;
    }
    setReady(true);
  }, [router]);

  function logout() {
    window.localStorage.removeItem("affiliate_token");
    window.localStorage.removeItem("affiliate_user");
    router.replace("/login");
  }

  if (!ready || !session) {
    return <div className="grid min-h-screen place-items-center bg-[#070707] text-white/70">Loading portal...</div>;
  }

  return (
    <AffiliatePortal
      displayName={session.display_name}
      referralIds={session.referral_ids}
      onLogout={logout}
    />
  );
}
