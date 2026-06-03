import Link from "next/link";
import {
  FaGithub,
  FaTwitter,
  FaLinkedin,
  FaDiscord,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[var(--primary-color)]" />


      {/* Glow Effects */}
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-pink-300/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        

        {/* Footer Content */}
        <div className="grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white">
              DevSnippets
            </h3>

            <p className="mt-4 text-pink-100/70">
              A modern platform for developers to save,
              organize, and discover reusable code snippets.
            </p>

            <div className="mt-6 flex gap-4">
              <Link
                href="#"
                className="
                  rounded-xl
                  bg-white/5
                  p-3
                  text-pink-100
                  backdrop-blur-md
                  transition
                  hover:bg-white/10
                "
              >
                <FaGithub size={18} />
              </Link>

              <Link
                href="#"
                className="
                  rounded-xl
                  bg-white/5
                  p-3
                  text-pink-100
                  backdrop-blur-md
                  transition
                  hover:bg-white/10
                "
              >
                <FaTwitter size={18} />
              </Link>

              <Link
                href="#"
                className="
                  rounded-xl
                  bg-white/5
                  p-3
                  text-pink-100
                  backdrop-blur-md
                  transition
                  hover:bg-white/10
                "
              >
                <FaLinkedin size={18} />
              </Link>

              <Link
                href="#"
                className="
                  rounded-xl
                  bg-white/5
                  p-3
                  text-pink-100
                  backdrop-blur-md
                  transition
                  hover:bg-white/10
                "
              >
                <FaDiscord size={18} />
              </Link>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-white">
              Product
            </h4>

            <ul className="mt-6 space-y-4 text-pink-100/70">
              <li>
                <Link href="#">Browse Snippets</Link>
              </li>
              <li>
                <Link href="#">Technologies</Link>
              </li>
              <li>
                <Link href="#">Collections</Link>
              </li>
              <li>
                <Link href="#">Popular Snippets</Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-white">
              Resources
            </h4>

            <ul className="mt-6 space-y-4 text-pink-100/70">
              <li>
                <Link href="#">Documentation</Link>
              </li>
              <li>
                <Link href="#">API Reference</Link>
              </li>
              <li>
                <Link href="#">Blog</Link>
              </li>
              <li>
                <Link href="#">Community</Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white">
              Company
            </h4>

            <ul className="mt-6 space-y-4 text-pink-100/70">
              <li>
                <Link href="#">About</Link>
              </li>
              <li>
                <Link href="#">Privacy Policy</Link>
              </li>
              <li>
                <Link href="#">Terms of Service</Link>
              </li>
              <li>
                <Link href="#">Contact</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="
            flex
            flex-col
            items-center
            justify-between
            gap-4
            border-t
            border-white/10
            py-8
            text-sm
            text-pink-100/60
            md:flex-row
          "
        >
          <p>
            © {new Date().getFullYear()} DevSnippets. All rights reserved.
          </p>

          <p>
            Built for developers who love clean code.
          </p>
        </div>
      </div>
      
    </footer>
  );
}