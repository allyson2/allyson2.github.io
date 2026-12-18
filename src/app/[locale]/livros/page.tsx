
"use client";

import { useMemo, useState } from "react";
import { books } from "@/data/portfolio";
import { Link } from "@/i18n/navigation";

type FilterConfig = {
  label: string;
  value: string;
  setter: (value: string) => void;
  options: string[];
};

export default function BooksPage() {
  const [age, setAge] = useState("Todos");
  const [genre, setGenre] = useState("Todos");
  const [theme, setTheme] = useState("Todos");

  const genres = [
    "Todos",
    ...Array.from(new Set(books.map((b) => b.genre))),
  ];

  const themes = [
    "Todos",
    ...Array.from(new Set(books.flatMap((b) => b.themes))),
  ];

  const filtered = useMemo(
    () =>
      books.filter(
        (b) =>
          (age === "Todos" || b.age === age) &&
          (genre === "Todos" || b.genre === genre) &&
          (theme === "Todos" || b.themes.includes(theme))
      ),
    [age, genre, theme]
  );

  const filters: FilterConfig[] = [
    {
      label: "Faixa etária",
      value: age,
      setter: setAge,
      options: ["Todos", "3–7", "10–14", "Adulto"],
    },
    {
      label: "Gênero",
      value: genre,
      setter: setGenre,
      options: genres,
    },
    {
      label: "Tema",
      value: theme,
      setter: setTheme,
      options: themes,
    },
  ];

  return (
    <main className="container py-12">
      <Link href="/" className="text-emerald-800 text-sm">
        ← Início
      </Link>

      <p className="eyebrow mt-10">Bibliografia</p>

      <h1 className="section-title mt-3">Livros publicados</h1>

      <p className="mt-3 text-stone-600">
        Explore as obras por faixa etária, gênero e tema.
      </p>

      <div className="mt-8 grid sm:grid-cols-3 gap-3">
        {filters.map(({ label, value, setter, options }) => (
          <label
            key={label}
            className="text-sm font-semibold"
          >
            {label}

            <select
              value={value}
              onChange={(e) => setter(e.target.value)}
              className="mt-2 block w-full rounded-xl border border-stone-300 bg-white p-3 font-normal"
            >
              {options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>

      <p className="mt-6 text-sm text-stone-500">
        {filtered.length} obra(s)
      </p>

      <div className="mt-4 grid md:grid-cols-3 gap-5">
        {filtered.map((b) => (
          <Link
            key={b.slug}
            href={`/livros/${b.slug}`}
            className="card"
          >
            <div className="aspect-[4/3] bg-[#e8eee7] flex items-center justify-center">
              <div className="w-32 h-44 bg-[#174d3b] text-white p-4 flex flex-col justify-between shadow-xl">
                <span>✳</span>
                <b className="text-xl">{b.title}</b>
                <small>{b.author}</small>
              </div>
            </div>

            <div className="p-5">
              <p className="text-xs text-emerald-800">
                {b.genre} · {b.age} anos
              </p>

              <h2 className="mt-2 text-xl font-bold">
                {b.title}
              </h2>

              <p className="mt-2 text-sm text-stone-600">
                {b.shortDescription}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {b.themes.map((x) => (
                  <span key={x} className="pill">
                    {x}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
