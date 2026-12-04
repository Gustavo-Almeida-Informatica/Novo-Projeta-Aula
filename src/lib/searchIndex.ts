import { topics as hardwareTopics } from "@/pages/Hardware";
import { programs as softwarePrograms, content as softwareContent } from "@/pages/Software";
import { timeline as historyTimeline, peripherals as historyPeripherals } from "@/pages/History";
import { galleryContent } from "@/pages/Gallery";
import { slugify } from "@/lib/slug";
import { matchesSearch } from "@/lib/textSearch";
export { normalizeSearch, matchesSearch } from "@/lib/textSearch";

export type SearchCategory = "Hardware" | "Software" | "História" | "Conectores";

export interface SearchItem {
  title: string;
  desc: string;
  category: SearchCategory;
  route: string;
  badgeClass: string;
}

const badgeClasses: Record<SearchCategory, string> = {
  Hardware: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  Software: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  "História": "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Conectores: "bg-purple-500/15 text-purple-300 border-purple-500/30",
};

function build(): SearchItem[] {
  const items: SearchItem[] = [];

  hardwareTopics.forEach((t) =>
    items.push({
      title: t.title,
      desc: t.desc,
      category: "Hardware",
      route: `/hardware?item=${slugify(t.title)}`,
      badgeClass: badgeClasses.Hardware,
    }),
  );

  softwarePrograms.forEach((p) =>
    items.push({
      title: p.name,
      desc: p.desc,
      category: "Software",
      route: `/software?tab=programas&item=${slugify(p.name)}`,
      badgeClass: badgeClasses.Software,
    }),
  );

  Object.entries(softwareContent).forEach(([tabId, sections]) =>
    sections.forEach((s) => {
      // Aba "em breve" (Drivers e BIOS) não tem conteúdo indexado
      if (tabId === "drivers") return;
      items.push({
        title: s.title,
        desc: s.desc,
        category: "Software",
        route: `/software?tab=${tabId}&item=${slugify(s.title)}`,
        badgeClass: badgeClasses.Software,
      });
    }),
  );

  // Módulos da área Lógica Básica
  items.push(
    {
      title: "Lógica de Programação — Visualg 3.0",
      desc: "Curso completo de algoritmos em Portugol do básico ao intermediário com 28 aulas práticas.",
      category: "Software",
      route: "/software?tab=logica",
      badgeClass: badgeClasses.Software,
    },
    {
      title: "Laboratório Visualg 3.0 Interativo",
      desc: "Escreva e execute algoritmos com entrada interativa (leia), controle de passos e inspeção de variáveis.",
      category: "Software",
      route: "/software?tab=logica",
      badgeClass: badgeClasses.Software,
    },
    {
      title: "HTML5 & CSS3 — Desenvolvimento Web",
      desc: "Curso completo de desenvolvimento web com 50 aulas do básico ao intermediário.",
      category: "Software",
      route: "/software?tab=logica",
      badgeClass: badgeClasses.Software,
    },
    {
      title: "Laboratório Web (HTML & CSS)",
      desc: "Editor duplo de HTML e CSS com pré-visualização ao vivo em telas de computador e celular.",
      category: "Software",
      route: "/software?tab=logica",
      badgeClass: badgeClasses.Software,
    },
    {
      title: "Teste seus Conhecimentos — Exercícios de Lógica e Web",
      desc: "Questões de múltipla escolha, verdadeiro ou falso, completar código e achar erros com explicações.",
      category: "Software",
      route: "/software?tab=logica",
      badgeClass: badgeClasses.Software,
    },
    {
      title: "Visual Studio Community & VS Code",
      desc: "Download oficial das ferramentas de desenvolvimento da Microsoft com guia comparativo ao Visualg.",
      category: "Software",
      route: "/software?tab=logica",
      badgeClass: badgeClasses.Software,
    }
  );

  historyTimeline.forEach((t) =>
    items.push({
      title: t.title,
      desc: t.desc,
      category: "História",
      route: `/historia?item=${slugify(t.title)}`,
      badgeClass: badgeClasses["História"],
    }),
  );

  historyPeripherals.forEach((sec) =>
    sec.items.forEach((it) =>
      items.push({
        title: it.name,
        desc: it.detail,
        category: "História",
        route: `/historia?item=${slugify(it.name)}`,
        badgeClass: badgeClasses["História"],
      }),
    ),
  );

  Object.entries(galleryContent).forEach(([catId, arr]) =>
    arr.forEach((g) =>
      items.push({
        title: g.title,
        desc: g.desc,
        category: "Conectores",
        route: `/galeria?cat=${catId}&item=${slugify(g.title)}`,
        badgeClass: badgeClasses.Conectores,
      }),
    ),
  );

  return items;
}

export const searchIndex: SearchItem[] = build();

export function searchAll(query: string, limit = 30): SearchItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return searchIndex
    .filter((it) => matchesSearch(q, it.title, it.desc))
    .slice(0, limit);
}
