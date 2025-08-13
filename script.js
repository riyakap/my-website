const jokes = [
  "Why don’t skeletons fight each other? They don’t have the guts.",
  "I told my wife she was drawing her eyebrows too high. She looked surprised.",
  "Why don’t some couples go to the gym? Because some relationships don’t work out.",
  "I asked the librarian if the library had books on paranoia… she whispered, 'They're right behind you.'",
  "Why can’t your nose be 12 inches long? Because then it’d be a foot."
];

document.getElementById('jokeBtn').addEventListener('click', () => {
  const randomIndex = Math.floor(Math.random() * jokes.length);
  document.getElementById('joke').textContent = jokes[randomIndex];
});
