const urlParams = new URLSearchParams(window.location.search);
const postId = urlParams.get("id");

const posts = JSON.parse(localStorage.getItem("posts")) || [];
const post = posts.find(p => p.id === postId);

const container = document.getElementById("postDetails");

if (post) {
    container.innerHTML = `
        <h2>${post.title}</h2>
        <p><strong>Author:</strong> ${post.author}</p>
        <p>${post.content}</p>
    `;
} else {
    container.innerHTML = "<p>Post not found.</p>";
}
