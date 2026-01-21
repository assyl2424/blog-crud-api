const API_URL = 'http://localhost:3000/blogs';

const blogForm = document.getElementById('blogForm');
const blogsDiv = document.getElementById('blogs');

async function fetchBlogs() {
  const res = await fetch(API_URL);
  const blogs = await res.json();

  blogsDiv.innerHTML = '';

  blogs.forEach(blog => {
    const div = document.createElement('div');
    div.className = 'blog';

    div.innerHTML = `
      <h3>${blog.title}</h3>
      <p>${blog.body}</p>
      <small>Author: ${blog.author}</small><br/>
      <button onclick="deleteBlog('${blog._id}')">Delete</button>
    `;

    blogsDiv.appendChild(div);
  });
}

blogForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const title = document.getElementById('title').value;
  const body = document.getElementById('body').value;
  const author = document.getElementById('author').value;

  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, body, author })
  });

  blogForm.reset();
  fetchBlogs();
});

async function deleteBlog(id) {
  await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });

  fetchBlogs();
}

fetchBlogs();