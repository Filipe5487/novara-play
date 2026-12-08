import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import QuizMasterClient from "./quiz-client";

export default async function QuizMasterPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/games/quiz-master");

  return <QuizMasterClient />;
}
