// Builds a path to a file in /public that works both locally ("/") and on GitHub Pages ("/<repo>/").
export const img = (name) => `${import.meta.env.BASE_URL}images/${name}`
