"use client";

import React, { useState } from "react";

export default function Home() {
  const [lang, setLang] = useState<"cn" | "en">("cn");

  const content = {
    cn: {
      name: "明泳伽",
      title: "传音控股｜海东青计划未来海外CEO候选人",
      intro: "创业型全球化业务候选人｜AI驱动分析｜跨文化执行力",
    },
    en: {
      name: "Akira Ming",
      title: "TRANSSION Holdings | Future Overseas CEO Candidate",
      intro: "Entrepreneurial Global Business Candidate",
    },
  };

  const t = content[lang];

  return (
    <main className="min-h-screen bg-[#f5f5f2] text-black px-8 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-end mb-10 gap-4">
          <button
            onClick={() => setLang("cn")}
            className="px-4 py-2 rounded-full border"
          >
            中文
          </button>

          <button
            onClick={() => setLang("en")}
            className="px-4 py-2 rounded-full border"
          >
            English
          </button>
        </div>

        <section className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="uppercase tracking-[0.3em] text-sm text-black/40 mb-5">
              Global Portfolio
            </div>

            <h1 className="text-7xl font-black leading-none">
              AKIRA
            </h1>

            <div className="mt-4 text-2xl text-black/50">
              {t.name}
            </div>

            <h2 className="mt-10 text-4xl font-bold leading-tight">
              {t.title}
            </h2>

            <p className="mt-6 text-xl text-black/60 leading-9">
              {t.intro}
            </p>
          </div>

          <div className="rounded-[36px] overflow-hidden border shadow-xl">
            <img
              src="/avatar.jpg"
              alt="avatar"
              className="w-full h-[560px] object-cover grayscale"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
