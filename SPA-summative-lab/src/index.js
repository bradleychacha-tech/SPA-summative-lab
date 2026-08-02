
const searchInput = document.getElementById("input");
const searchButton = document.getElementById("search-btn");

const wordTitle = document.getElementById("title");
const wordMeaning = document.getElementById("meaning");
const synonym = document.getElementById("synonym");
const audio = document.getElementById("audio");

const output = document.getElementById("meaning-output");
const info = document.getElementById("text-info");

// Listen for button clicks
searchButton.addEventListener("click", () => {
  const word = searchInput.value;

  fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
 .then(response => response.json())
    .then(data => {
      
   const wordData = data[0];
      const firstMeaning = wordData.meanings[0];

      // Show the results box
      output.style.display = "block";
      info.textContent = "";

      
      wordTitle.textContent = wordData.word;
      wordMeaning.textContent = firstMeaning.definitions[0].definition;

      // Check if there are any synonyms
      if (firstMeaning.synonyms.length > 0) {
        synonym.textContent = firstMeaning.synonyms[0];
      } else {
        synonym.textContent = "No synonym found";
      }

      // Set the audio 
      audio.src = wordData.phonetics[0].audio;
    })
    .catch(() => {
      output.style.display = "none";
      info.textContent = "Word not found.";
    });
});