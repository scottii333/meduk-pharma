/** The current year for the copyright line, cached so pages stay static under Cache Components. */
export async function currentYear(): Promise<number> {
  "use cache";
  return new Date().getFullYear();
}
