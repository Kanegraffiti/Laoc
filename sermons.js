export const sermons = [
  { title: "Abide in Christ", date: "2026-12-13", season: "Life in the Vine", teacher: "Sample teacher A", passage: "John 15:1–11", study: "study.html", notes: ["Read John 15:1–5 and trace the relationship between the vine, branches, and fruit.", "Revisit verses 7–11 and note what Jesus says about his words, love, and joy."], summary: "Jesus uses the image of the vine and branches to teach his disciples about staying close to him and bearing fruit." },
  { title: "Love One Another", date: "2026-12-06", season: "Life in the Vine", teacher: "Sample teacher B", passage: "John 15:12–17", notes: ["Compare Jesus’ command in verse 12 with the example in verse 13.", "Identify one way to practice sacrificial love this week."], summary: "Jesus calls his disciples to love one another as he has loved them." },
  { title: "When We Pray Together", date: "2026-11-29", season: "Life Together", teacher: "Sample teacher A", passage: "Acts 4:23–31", notes: ["Observe how the believers address God and describe what happened.", "Identify what they ask for in the face of opposition."], summary: "The early believers respond to opposition with a shared prayer for boldness." },
];

export function filterSermons({ title, season, teacher, date }) {
  const query = title.trim().toLowerCase();
  return sermons.filter(sermon => sermon.title.toLowerCase().includes(query)
    && (!season || sermon.season === season)
    && (!teacher || sermon.teacher === teacher)
    && (!date || sermon.date === date));
}
