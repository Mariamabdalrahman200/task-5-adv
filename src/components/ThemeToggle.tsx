import { FiMoon, FiSun } from "react-icons/fi"

interface ThemeToggleProps {
  toggleTheme: () => void
}

const ThemeToggle = ({ toggleTheme }: ThemeToggleProps) => {
  return (
      <button type="button" onClick={toggleTheme}
      className="relative flex cursor-pointer items-center gap-16 rounded-full bg-bg-dark px-16 py-8 transition-colors duration-300 dark:bg-white">
      <FiSun className="size-24 text-white" />
      <FiMoon className="size-24 text-bg-dark" />
      <span className="absolute left-16 top-8 z-10 size-24 translate-x-[calc(100%+16px)] rounded-full bg-white transition-all duration-300 dark:translate-x-0 dark:bg-bg-dark" />
    </button>
  )
}

export default ThemeToggle
