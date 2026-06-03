"use client";

import { createSnippet } from "@/services/snippet.service";
import { useState } from "react";

export default function CreateSnippetPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

const handelSubmit = async () => {
  try {
    setLoading(true);
    setMessage("");

    const result = await createSnippet({
      title,
      description,
      language,
      code,
    });

    console.log(result);

    setMessage("Snippet created successfully");

    setTitle("");
    setDescription("");
    setLanguage("javascript");
    setCode("");
  } catch (error) {
    setMessage("Failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <main className="min-h-screen relative overflow-hidden bg-[#09090f] text-white">
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[var(--primary-color)] opacity-20 blur-[180px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[var(--secondary-color)] opacity-20 blur-[180px]" />

      <div className="relative max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <span className="px-4 py-1 rounded-full border border-white/10 bg-white/5 text-sm text-gray-300">
            DevSnippets
          </span>

          <h1 className="mt-6 text-5xl font-bold bg-gradient-to-r from-[var(--accent-color)] via-pink-300 to-purple-300 bg-clip-text text-transparent">
            Create New Snippet
          </h1>

          <p className="mt-4 text-gray-400 text-lg max-w-2xl">
            Store, organize, and share your code snippets with a beautiful and
            developer-friendly experience.
          </p>
        </div>

        {/* Main Card */}
        <div
          className="
            backdrop-blur-xl
            bg-[var(--background)]
            border
            border-white/10
            rounded-[var(--border-radius)]
            shadow-[0_8px_40px_rgba(0,0,0,0.4)]
            overflow-hidden
          "
        >
          {/* Top Gradient Border */}
          <div className="h-1 bg-gradient-to-r from-[var(--primary-color)] via-[var(--accent-color)] to-[var(--secondary-color)]" />

          <div className="p-8 space-y-8">
            {/* Title */}
            <div>
              <label className="block mb-3 text-sm font-medium text-gray-300">
                Snippet Title
              </label>

              <input
                type="text"
                placeholder="e.g. Debounce Function"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="
                  w-full
                  bg-white/5
                  border
                  border-white/10
                  rounded-xl
                  px-4
                  py-3
                  outline-none
                  transition
                  focus:border-[var(--accent-color)]
                  focus:ring-2
                  focus:ring-[var(--accent-color)]/30
                "
              />
            </div>

            {/* Language */}
            <div>
              <label className="block mb-3 text-sm font-medium text-gray-300">
                Programming Language
              </label>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="
                  w-full
                  bg-white/5
                  border
                  border-white/10
                  rounded-xl
                  px-4
                  py-3
                  outline-none
                  transition
                  focus:border-[var(--accent-color)]
                "
              >
                <option value="javascript">JavaScript</option>
                <option value="typescript">TypeScript</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="cpp">C++</option>
                <option value="go">Go</option>
                <option value="rust">Rust</option>
              </select>
            </div>

            {/* Code Editor */}
            <div>
              <label className="block mb-3 text-sm font-medium text-gray-300">
                Code
              </label>

              <div className="rounded-xl overflow-hidden border border-white/10">
                {/* Fake Editor Header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-black/30 border-b border-white/10">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />

                  <span className="ml-3 text-xs text-gray-400">
                    {language}.snippet
                  </span>
                </div>

                <textarea
                  rows={18}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="// Write your awesome code here..."
                  className="
                    w-full
                    bg-black/40
                    text-green-300
                    font-mono
                    p-5
                    resize-none
                    outline-none
                    text-sm
                  "
                />
              </div>
            </div>

            {/* Tags */}
            <div>
              <label className="block mb-3 text-sm font-medium text-gray-300">
                Tags
              </label>

              <input
                type="text"
                placeholder="react, nextjs, mongodb"
                className="
                  w-full
                  bg-white/5
                  border
                  border-white/10
                  rounded-xl
                  px-4
                  py-3
                  outline-none
                  transition
                  focus:border-[var(--accent-color)]
                "
              />
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
              onClick={handelSubmit}
                className="
                  flex-1
                 btn
                "
              >
                {loading ? "Creating..." : "Publish Snippet"}
              </button>

              <button
                className="
                  flex-1
                  btn-2nd
                "
              >
                Save Draft
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <div className="bg-white/5 border border-white/10 rounded-xl p-5 backdrop-blur-lg">
            <h3 className="font-semibold mb-2">Syntax Highlighting</h3>
            <p className="text-gray-400 text-sm">
              Supports multiple programming languages.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-5 backdrop-blur-lg">
            <h3 className="font-semibold mb-2">Private Snippets</h3>
            <p className="text-gray-400 text-sm">
              Keep snippets private until you're ready to share.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-5 backdrop-blur-lg">
            <h3 className="font-semibold mb-2">Cloud Sync</h3>
            <p className="text-gray-400 text-sm">
              Access your snippets from anywhere.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
