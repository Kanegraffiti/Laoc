export const sermons = [
  { title: "Abide in Christ", date: "2026-12-13", season: "Life in the Vine", teacher: "Sample teacher A", passage: "John 15:1–11", study: "study.html", summary: "Jesus uses the image of the vine and branches to teach his disciples about staying close to him and bearing fruit." },
  { title: "Love One Another", date: "2026-12-06", season: "Life in the Vine", teacher: "Sample teacher B", passage: "John 15:12–17", summary: "Jesus calls his disciples to love one another as he has loved them." },
  { title: "When We Pray Together", date: "2026-11-29", season: "Life Together", teacher: "Sample teacher A", passage: "Acts 4:23–31", summary: "The early believers respond to opposition with a shared prayer for boldness." },
];

export function filterSermons({ title, season, teacher, date }) {
  const query = title.trim().toLowerCase();
  return sermons.filter(sermon => sermon.title.toLowerCase().includes(query)
    && (!season || sermon.season === season)
    && (!teacher || sermon.teacher === teacher)
    && (!date || sermon.date === date));
}
