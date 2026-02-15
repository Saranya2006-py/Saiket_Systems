document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("postsContainer");
    const posts = JSON.parse(localStorage.getItem("posts")) || [];

    container.innerHTML = "";

    posts.forEach(post => {
        if (post.status === "published") {
            const div = document.createElement("div");
            div.className = "post-card";
            div.innerHTML = `
                <h3>${post.title}</h3>
                <p><strong>Author:</strong> ${post.author}</p>
                <p>${post.content.substring(0, 100)}...</p>
                <div class="post-actions">
                    <a href="post.html?id=${post.id}" class="btn">Read More</a>
                    <a href="editor.html?id=${post.id}" class="btn">Edit</a>
                    <button onclick="deletePost('${post.id}')" class="btn">Delete</button>
                </div>
            `;
            container.appendChild(div);
        }
    });
});

function deletePost(id) {
    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    posts = posts.filter(post => post.id !== id);
    localStorage.setItem("posts", JSON.stringify(posts));
    location.reload();
}
