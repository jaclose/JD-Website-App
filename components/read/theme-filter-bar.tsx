const filters = ["All", "Essays", "Field Notes", "Audio", "Themes"];
const themes = ["Faith", "Medicine", "Research", "Discipline", "Training", "Ideas", "Writing"];

// Static content-type and theme filter controls for the read route.
/** Renders the read-route filter and theme buttons. */
export function ThemeFilterBar() {
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap gap-3">
        {filters.map((filter, index) => (
          <button
            key={filter}
            className={
              index === 0
                ? "button-primary py-2.5"
                : "button-secondary py-2.5"
            }
            type="button"
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {themes.map((theme) => (
          <button key={theme} className="pill transition hover:border-brass/40 hover:text-parchment" type="button">
            {theme}
          </button>
        ))}
      </div>
    </div>
  );
}
