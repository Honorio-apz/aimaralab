// Author lists in src/data/publications.js are written "Last, First, Last, First, …".

/** Returns the first `max` authors' last names, adding "et al." when there are more. */
export function shortAuthors(authors = "", max = 2) {
  const parts = authors.split(", ");
  const people = [];
  for (let i = 0; i < parts.length; i += 2) people.push(parts[i]);
  return people.length > max
    ? `${people.slice(0, max).join(", ")} et al.`
    : people.join(", ");
}
