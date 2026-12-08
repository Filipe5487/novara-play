import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import SpeedChallengeClient from "./speed-client";

export default async function SpeedChallengePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/games/speed-challenge");
  return <SpeedChallengeClient />;
}
