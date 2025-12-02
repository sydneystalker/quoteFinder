// Helper function to format MySQL dates better
function formatDate(dateString) {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  const options = { year: "numeric", month: "long", day: "numeric" };
  return date.toLocaleDateString("en-US", options);
}

document.addEventListener("DOMContentLoaded", () => {
  const authorLinks = document.querySelectorAll(".author-link");
  const authorInfo = document.querySelector("#authorInfo");

  if (!authorLinks.length || !authorInfo) return;

  authorLinks.forEach(link => {
    link.addEventListener("click", getAuthorInfo);
  });

  async function getAuthorInfo(event) {
    event.preventDefault();

    const authorId = this.dataset.authorId;
    if (!authorId) return;

    authorInfo.innerHTML =
      '<p class="text-muted mb-0">Loading author details…</p>';

    try {
      const response = await fetch(`/api/author/${authorId}`);
      const data = await response.json();

      if (!data || !data.length) {
        authorInfo.innerHTML =
          '<p class="text-danger mb-0">Author not found.</p>';
        return;
      }

      const author = data[0];

      authorInfo.innerHTML = `
        <h1 class="h4 mb-3">${author.firstName} ${author.lastName}</h1>
        <img src="${author.portrait}" alt="${author.firstName} ${author.lastName}"
             class="img-fluid rounded mb-3" width="200">

        <p class="mb-1"><strong>Date of Birth:</strong> ${formatDate(author.dob)}</p>
        <p class="mb-1"><strong>Date of Death:</strong> ${formatDate(author.dod)}</p>
        <p class="mb-1"><strong>Sex:</strong> ${author.sex}</p>
        <p class="mb-1"><strong>Country:</strong> ${author.country}</p>
        <p class="mb-1"><strong>Profession:</strong> ${author.profession}</p>

        <p class="mt-3"><strong>Biography:</strong></p>
        <p>${author.biography}</p>
      `;
    } catch (err) {
      console.error("Error fetching author:", err);
      authorInfo.innerHTML =
        '<p class="text-danger mb-0">Error loading author details.</p>';
    }
  }
});
