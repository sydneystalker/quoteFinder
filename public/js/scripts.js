//Event listeners
let authorLinks = document.querySelectorAll("a");
for (authorLink of authorLinks) {
    authorLink.addEventListener("click", getAuthorInfo);
}

// Helper function to format MySQL dates better
function formatDate(dateString) {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    const options = { year: "numeric", month: "long", day: "numeric" };
    return date.toLocaleDateString("en-US", options);
}

async function getAuthorInfo() {
    var myModal = new bootstrap.Modal(document.getElementById('authorModal'));
    myModal.show();
    
    let url = `/api/author/${this.id}`;
    let response = await fetch(url);
    let data = await response.json();

    let author = data[0]; 

    let authorInfo = document.querySelector("#authorInfo");

    authorInfo.innerHTML = `
        <h1>${author.firstName} ${author.lastName}</h1>
        <img src="${author.portrait}" width="200"><br><br>

        <strong>Date of Birth:</strong> ${formatDate(author.dob)} <br>
        <strong>Date of Death:</strong> ${formatDate(author.dod)} <br>
        <strong>Sex:</strong> ${author.sex} <br>
        <strong>Country:</strong> ${author.country} <br>
        <strong>Profession:</strong> ${author.profession} <br><br>

        <strong>Biography:</strong> <br>
        ${author.biography}
    `;
}
