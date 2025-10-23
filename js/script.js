let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
let editIndex = null;

function isValidURL(url) {
  const regex = /^(https?:\/\/)?([\w\-]+\.)+[a-z]{2,}(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)?$/i;
  return regex.test(url);
}

function addBookmark() {
  const siteName = document.getElementById('siteName').value.trim();
  const siteURL = document.getElementById('siteURL').value.trim();
  const alertBox = document.getElementById('alertBox');
  const addBtn = document.querySelector("button");

  alertBox.style.display = 'none';

  if (!siteName || !siteURL) {
    alertBox.textContent = '⚠️ Please fill in both fields!';
    alertBox.style.display = 'block';
    return;
  }

  if (!isValidURL(siteURL)) {
    alertBox.textContent = '⚠️ Please enter a valid URL!';
    alertBox.style.display = 'block';
    return;
  }

  if (editIndex !== null) {
    bookmarks[editIndex] = { name: siteName, url: siteURL };
    editIndex = null;
    addBtn.textContent = "Add Bookmark";
  } else {
    const bookmark = { name: siteName, url: siteURL };
    bookmarks.push(bookmark);
  }

  localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
  displayBookmarks();

  document.getElementById('siteName').value = '';
  document.getElementById('siteURL').value = '';
}

function displayBookmarks() {
  const tbody = document.querySelector('#bookmarksTable tbody');
  tbody.innerHTML = '';

  bookmarks.forEach((bookmark, index) => {
    const row = `
      <tr>
        <td>${bookmark.name}</td>
        <td>
          <a href="${bookmark.url}" target="_blank">
            <button class="visit-btn">Visit</button>
          </a>
        </td>
        <td>
          <button class="edit-btn" onclick="editBookmark(${index})">Edit</button>
          <button class="delete-btn" onclick="deleteBookmark(${index})">Delete</button>
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
  displayBookmarks();
}

function editBookmark(index) {
  const bookmark = bookmarks[index];
  document.getElementById('siteName').value = bookmark.name;
  document.getElementById('siteURL').value = bookmark.url;
  document.querySelector("button").textContent = "Save Changes";
  editIndex = index;
}

displayBookmarks();
