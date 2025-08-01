import { useEffect, useState } from "react";

function ThemeToggle() {
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    const html = document.documentElement;

    if (isDark) {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="flex items-center gap-2 px-4 py-2 bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100 rounded-lg shadow hover:bg-zinc-200 dark:hover:bg-zinc-700 transition"
    >
      {isDark ? (
        <>
          🌙 <span>Dark</span>
        </>
      ) : (
        <>
          ☀️ <span>Light</span>
        </>
      )}
    </button>
  );
}

export default ThemeToggle;
