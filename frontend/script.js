
fetch("http://localhost:5000/api/projects")
  .then(res => res.json())
  .then(data => {
    console.log("API DATA:", data);

    const container = document.getElementById("projects-container");
    container.innerHTML = "";

    // IMPORTANT: backend returns array directly
    data.forEach(project => {
      container.innerHTML += `
        <div class="card">
          <h3>${project.title}</h3>
          <p>${project.description}</p>

          <div class="btns">
            <a href="${project.githubLink}" target="_blank">GitHub</a>
            <a href="${project.liveLink}" target="_blank">Live</a>
          </div>
        </div>
      `;
    });
  })
  .catch(err => console.log("Error:", err));