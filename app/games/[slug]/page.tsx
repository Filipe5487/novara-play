import Link from "next/link";
import { ArrowLeft, Gamepad2 } from "lucide-react";

const titles: Record<string, string> = {
  "quiz-master": "QUIZ MASTER",
  "speed-challenge": "SPEED CHALLENGE",
  "brain-master": "BRAIN MASTER",
};

export function generateStaticParams() {
  return Object.keys(titles).map((slug) => ({ slug }));
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const title = titles[slug] ?? "JOGO";
  return <main className="grid min-h-screen place-items-center bg-[#09090b] px-5 text-center text-white"><div className="max-w-lg"><Link href="/games" className="mb-10 inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-white"><ArrowLeft size={16}/> Todos os jogos</Link><div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-[#c7f36b]/10 text-[#c7f36b]"><Gamepad2 size={36}/></div><p className="mt-8 text-xs font-black tracking-[.25em] text-[#c7f36b]">EM DESENVOLVIMENTO</p><h1 className="mt-3 text-3xl font-black">{title}</h1><p className="mt-4 leading-7 text-zinc-400">Estamos a preparar este desafio. Em breve poderás jogar, acumular XP e acompanhar a tua evolução.</p><Link href="/games" className="mt-8 inline-flex rounded-full bg-[#c7f36b] px-6 py-3 text-sm font-black text-black">Explorar outros jogos</Link></div></main>;
}