
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
} from "react-icons/si";
import {
  HiOutlineCodeBracket,
  HiOutlineMagnifyingGlass,
  HiOutlineBolt,
  HiOutlineCloud,
} from "react-icons/hi2";


const technologies = [
  {
    name: "JavaScript",
    snippets: "2.4K Snippets",
    icon: SiJavascript,
    color: "#F7DF1E",
  },
  {
    name: "TypeScript",
    snippets: "1.8K Snippets",
    icon: SiTypescript,
    color: "#3178C6",
  },
  {
    name: "React",
    snippets: "3.1K Snippets",
    icon: SiReact,
    color: "#61DAFB",
  },
  {
    name: "Next.js",
    snippets: "1.2K Snippets",
    icon: SiNextdotjs,
    color: "#FFFFFF",
  },
  {
    name: "Node.js",
    snippets: "1.9K Snippets",
    icon: SiNodedotjs,
    color: "#339933",
  },
  {
    name: "Python",
    snippets: "2.7K Snippets",
    icon: SiPython,
    color: "#3776AB",
  },
];

const features = [
  {
    title: "Organize Effortlessly",
    description:
      "Keep all your snippets categorized by language, framework, or project. Never lose useful code again.",
    icon: HiOutlineCodeBracket,
  },
  {
    title: "Find Anything Instantly",
    description:
      "Powerful search helps you locate snippets in seconds instead of digging through folders and files.",
    icon: HiOutlineMagnifyingGlass,
  },
  {
    title: "Boost Development Speed",
    description:
      "Reuse battle-tested code snippets and spend more time building features instead of rewriting code.",
    icon: HiOutlineBolt,
  },
  {
    title: "Access Anywhere",
    description:
      "Your snippet library is available from any device, ensuring your best code is always within reach.",
    icon: HiOutlineCloud,
  },
];

export default function HomePage() {
  return (
    <main>

      <section className="relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0  bg-[var(--primary-color)]" />

        {/* Blur Effects */}
        <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-pink-500/20 blur-3xl" />
        <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-12">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            {/* Left Side */}
            <div>
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-pink-200 backdrop-blur-md">
                ✨ Store, Share & Discover Code Snippets
              </span>

              <h1 className="mt-6 text-5xl font-extrabold leading-tight text-white lg:text-7xl">
                Save Your
                <span className="block bg-gradient-to-r from-pink-300 to-purple-200 bg-clip-text text-transparent">
                  Best Code
                </span>
                Forever
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-pink-100/80">
                Organize, search, and share your favorite code snippets in
                seconds. Build your personal developer library and never lose
                useful code again.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <button className="btn bg-border-red">
                  Create Snippet
                </button>

                <button className="rounded-xl border border-white/10 bg-white/5 px-8 py-4 font-semibold text-pink-100 backdrop-blur-md transition hover:bg-white/10">
                  Explore Library
                </button>
              </div>

              <div className="mt-12 flex gap-8">
                <div>
                  <h3 className="text-3xl font-bold text-white">10K+</h3>
                  <p className="text-pink-200/70">Snippets Saved</p>
                </div>

                <div>
                  <h3 className="text-3xl font-bold text-white">5K+</h3>
                  <p className="text-pink-200/70">Developers</p>
                </div>

                <div>
                  <h3 className="text-3xl font-bold text-white">50+</h3>
                  <p className="text-pink-200/70">Languages</p>
                </div>
              </div>
            </div>

            {/* Right Side */}
            <div className="relative">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
                <div className="mb-4 flex gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400" />
                  <div className="h-3 w-3 rounded-full bg-green-400" />
                </div>

                <pre className="overflow-x-auto text-sm text-pink-100">
                  <code>{`const createSnippet = async () => {
  const response = await fetch(
    "/api/snippets",
    {
      method: "POST",
      body: JSON.stringify(data)
    }
  );

  return response.json();
};`}</code>
                </pre>
              </div>

              {/* Floating Cards */}
              <div className="absolute -left-8 top-10 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-md">
                <p className="text-sm text-pink-100">⚡ Auto Search</p>
              </div>

              <div className="absolute -right-6 bottom-10 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-md">
                <p className="text-sm text-pink-100">🚀 One-click Sharing</p>
              </div>
            </div>
          </div>
        </div>
      </section>



 <section className="relative overflow-hidden py-28">
      {/* Background */}
      <div className="absolute inset-0 bg-[var(--primary-color)]" />

      {/* Gradient Layer */}
      <div className="absolute inset-0 bg-[var(--primary-color)] opacity-95" />

      {/* Decorative Glows */}
      <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-white/5 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-pink-300/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-pink-100 backdrop-blur-md">
            Popular Technologies
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white md:text-6xl">
            Snippets for Every
            <span className="block bg-gradient-to-r from-pink-200 via-white to-pink-300 bg-clip-text text-transparent">
              Modern Tech Stack
            </span>
          </h2>

          <p className="mt-6 text-lg text-pink-100/70">
            Explore thousands of developer-curated snippets across
            languages, frameworks, and backend technologies.
          </p>
        </div>

        {/* Technologies Grid */}
        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((tech) => {
            const Icon = tech.icon;

            return (
              <div
                key={tech.name}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/5
                  p-8
                  backdrop-blur-xl
                  transition-all
                  duration-500
                  hover:-translate-y-3
                  hover:border-white/20
                  hover:shadow-2xl
                "
              >
                {/* Hover Gradient */}
                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-br
                    from-[var(--accent-color)]/20
                    via-transparent
                    to-[var(--secondary-color)]/20
                    opacity-0
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                  "
                />

                {/* Top Glow */}
                <div
                  className="
                    absolute
                    -right-12
                    -top-12
                    h-32
                    w-32
                    rounded-full
                    blur-3xl
                    opacity-0
                    transition-opacity
                    duration-500
                    group-hover:opacity-30
                  "
                  style={{
                    backgroundColor: tech.color,
                  }}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <div
                    className="
                      flex
                      h-20
                      w-20
                      items-center
                      justify-center
                      rounded-2xl
                      bg-white/10
                      backdrop-blur-md
                      transition-all
                      duration-500
                      group-hover:scale-110
                      group-hover:rotate-3
                    "
                  >
                    <Icon
                      size={42}
                      style={{
                        color: tech.color,
                      }}
                    />
                  </div>

                  {/* Content */}
                  <h3 className="mt-6 text-2xl font-bold text-white">
                    {tech.name}
                  </h3>

                  <p className="mt-2 text-pink-100/60">
                    {tech.snippets}
                  </p>

                  <div className="mt-6 h-px w-full bg-gradient-to-r from-white/20 to-transparent" />

                  <button
                    className="
                      mt-6
                      flex
                      items-center
                      gap-2
                      text-sm
                      font-medium
                      text-pink-200
                    "
                  >
                    Explore Collection

                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 flex justify-center">
          <button
            className="
              rounded-2xl
              bg-[var(--accent-color)]
              px-8
              py-4
              text-sm
              font-semibold
              text-white
              shadow-lg
              shadow-[var(--accent-color)]/30
              transition-all
              duration-300
              hover:scale-105
            "
          >
            View All Technologies
          </button>
        </div>
      </div>
    </section>



      <section className="relative overflow-hidden py-28">
      {/* Main Theme Background */}
      <div className="absolute inset-0 bg-[var(--primary-color)]" />

      

      {/* Glow Effects */}
      <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-pink-300/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-pink-100 backdrop-blur-md">
            Why DevSnippets
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white md:text-6xl">
            Built for Developers Who
            <span className="block bg-gradient-to-r from-pink-200 via-white to-pink-300 bg-clip-text text-transparent">
              Value Their Time
            </span>
          </h2>

          <p className="mt-6 text-lg text-pink-100/70">
            Stop searching through old projects, notes, and chat messages.
            Store your best code in one organized place and reuse it whenever
            you need it.
          </p>
        </div>

        {/* Features */}
        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/5
                  p-8
                  backdrop-blur-xl
                  transition-all
                  duration-500
                  hover:-translate-y-2
                  hover:border-white/20
                "
              >
                {/* Hover Gradient */}
                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-br
                    from-[var(--accent-color)]/20
                    via-transparent
                    to-[var(--secondary-color)]/20
                    opacity-0
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                  "
                />

                <div className="relative z-10">
                  <div
                    className="
                      flex
                      h-16
                      w-16
                      items-center
                      justify-center
                      rounded-2xl
                      bg-white/10
                      backdrop-blur-md
                      transition-transform
                      duration-500
                      group-hover:scale-110
                    "
                  >
                    <Icon
                      size={34}
                      className="text-pink-200"
                    />
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold text-white">
                    {feature.title}
                  </h3>

                  <p className="mt-4 leading-7 text-pink-100/70">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Premium Highlight */}
        <div
          className="
            mt-20
            overflow-hidden
            rounded-3xl
            border
            border-white/10
            bg-white/5
            p-10
            text-center
            backdrop-blur-xl
          "
        >
          <h3 className="text-3xl font-bold text-white">
            Your Personal Code Knowledge Base
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-pink-100/70">
            Every snippet you save becomes part of a searchable library that
            grows with your experience. Build once, reuse forever.
          </p>

          <button
            className="
              mt-8
              rounded-2xl
              bg-[var(--accent-color)]
              px-8
              py-4
              font-semibold
              text-white
              shadow-lg
              shadow-[var(--accent-color)]/30
              transition-all
              duration-300
              hover:scale-105
            "
          >
            Start Building Your Library
          </button>
        </div>
      </div>
    </section>

    
{/* CTA Section */}
        <div
          className="
            border-b
            border-white/10
            py-24
            text-center
            bg-[var(--primary-color)]
          "
        >
          <h2 className="text-4xl font-bold text-white md:text-6xl">
            Start Building Your
            <span className="block bg-gradient-to-r from-pink-200 via-white to-pink-300 bg-clip-text text-transparent">
              Snippet Library Today
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-pink-100/70">
            Save your best code, organize your workflow, and access
            your snippets whenever inspiration strikes.
          </p>

          <button
            className="
              mt-10
              rounded-2xl
              bg-[var(--accent-color)]
              px-8
              py-4
              font-semibold
              text-white
              shadow-lg
              shadow-[var(--accent-color)]/30
              transition-all
              duration-300
              hover:scale-105
            "
          >
            Create Your First Snippet
          </button>
        </div>

    </main>
  );
}
