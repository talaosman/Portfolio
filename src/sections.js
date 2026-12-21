// Single source of truth for the site's sections. The order here is the
// order of the navigation menu and of the previous/next pager.
export const HOME = { id: "home", label: "Home", title: "Home" };

export const SECTIONS = [
  { id: "about", label: "About", title: "About Me" },
  { id: "experience", label: "Experience", title: "Professional Experience" },
  { id: "skills", label: "Skills", title: "Skills" },
  { id: "projects", label: "Projects", title: "Projects" },
  { id: "education", label: "Education", title: "Education" },
  { id: "contact", label: "Contact", title: "Get In Touch" },
];

// Old anchors from the single-page layout keep working.
export const ALIASES = { volunteer: "experience" };

export const ALL = [HOME, ...SECTIONS];
