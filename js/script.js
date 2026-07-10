document.getElementById("goBtn").addEventListener("click", (event) => {
  const file = document.getElementById("file").files[0];
  if (file.name.endsWith(".json")) {
    file.text()
    .then(data => JSON.parse(data))
    .then(chart => {
      const chart2 = [];
      chart.notes.hard.forEach(note => {
        const time = note.t + delay;
        for (let i = 0; i < 2; i++) {
          chart2.push({
            t: 
          });
        }
      })
    })
  } else {
    alert("File is not a .json");
    throw new Error("File is not a .json");
  }
});