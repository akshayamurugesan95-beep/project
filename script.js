let posts = [];
function addPost() {
let title = document.getElementById("title").value;
let content = document.getElementById("content").value;
if (title === "" || content === "") {
alert("Please fill all fields");
return;
    }
let post = {
id: Date.now(),
title: title,
content: content
    };
posts.push(post);
displayPosts();
document.getElementById("title").value = "";
document.getElementById("content").value = "";
}
function displayPosts() {
let postsContainer = document.getElementById("posts");
postsContainer.innerHTML = "";
posts.forEach(post => {
postsContainer.innerHTML += `
<div class="post">
<h3>${post.title}</h3>
<p>${post.content}</p>
<button onclick="deletePost(${post.id})">
 Delete</button>
  </div>
        `;
    });
}
function deletePost(id) {
posts = posts.filter(post => post.id !== id);
displayPosts();
}