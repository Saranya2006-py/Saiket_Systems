const form = document.getElementById("postForm");
const urlParams = new URLSearchParams(window.location.search);
const postId = urlParams.get("id");

let posts = JSON.parse(localStorage.getItem("posts")) || [];

if (postId) {
    const post = posts.find(p => p.id === postId);
    document.getElementById("postId").value = post.id;
    document.getElementById("title").value = post.title;
    document.getElementById("author").value = post.author;
    document.getElementById("content").value = post.content;
    document.getElementById("status").value = post.status;
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const id = document.getElementById("postId").value || Date.now().toString();
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const content = document.getElementById("content").value;
    const status = document.getElementById("status").value;

    const existingIndex = posts.findIndex(p => p.id === id);

    const newPost = { id, title, author, content, status };

    if (existingIndex > -1) {
        posts[existingIndex] = newPost;
    } else {
        posts.push(newPost);
    }

    localStorage.setItem("posts", JSON.stringify(posts));
    window.location.href = "index.html";
});
