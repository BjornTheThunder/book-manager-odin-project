let currentId = 0;
let isEditing = false;

class Book {
  constructor(title, author, description) {
    this.id = currentId++;
    this.title = title;
    this.author = author;
    this.description = description;
  }
}

const modal = document.getElementById("scroll-modal");
const addBtn = document.getElementById("add-scroll-btn");
const closeBtn = document.querySelector(".close-modal");
const scrollForm = document.getElementById("scroll-form");
const collectionGrid = document.getElementById("collection-grid");
const searchInput = document.querySelector('input[type="text"]');

let books = [
  new Book(
    "The Iliad",
    "Homer",
    "An epic poem recounting the final weeks of the Trojan War and the wrath of Achilles.",
  ),
  new Book(
    "The Republic",
    "Plato",
    "A Socratic dialogue concerning justice and the order and character of the just city-state.",
  ),
  new Book(
    "The Odyssey",
    "Homer",
    "An epic poem recounting the story of Odysseus and its journey to its home land",
  ),
];

function generateBookPanel(book) {
  const article = document.createElement("article");
  article.className = "book-panel";

  const h2 = document.createElement("h2");
  h2.className = "book-title";
  h2.textContent = book.title;

  const span = document.createElement("span");
  span.className = "author";
  span.textContent = book.author;

  const p = document.createElement("p");
  p.className = "book-description";
  p.textContent = book.description;

  const actionsDiv = document.createElement("div");
  actionsDiv.className = "book-actions";

  const editBtn = document.createElement("button");
  editBtn.className = "btn btn-edit";
  editBtn.textContent = "Edit";
  editBtn.addEventListener("click", () => {
    editBookById(book.id);
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "btn btn-delete";
  deleteBtn.textContent = "Burn";
  deleteBtn.addEventListener("click", () => {
    deleteBookById(book.id);
  });

  actionsDiv.append(editBtn, deleteBtn);
  article.append(h2, span, p, actionsDiv);

  return article;
}

function deleteBookById(id) {
  const index = books.findIndex((book) => book.id === id);
  if (index !== -1) {
    // Find the actual DOM element
    const panels = document.querySelectorAll(".book-panel");
    const panelToDelete = panels[index];

    panelToDelete.classList.add("burning");

    // Wait for animation to finish before reloading
    setTimeout(() => {
      books.splice(index, 1);
      reloadBookLibrary(books);
    }, 750);
  }
}

function editBookById(id) {
  const index = books.findIndex((book) => book.id === id);

  let book = books[index];

  modal.classList.add("show");
  document.getElementById("title").value = book.title;
  document.getElementById("author").value = book.author;
  document.getElementById("description").value = book.description;

  scrollForm.onsubmit = (e) => {
    e.preventDefault();
    modal.classList.remove("show");

    books[index].title = document.getElementById("title").value;
    books[index].author = document.getElementById("author").value;
    books[index].description = document.getElementById("description").value;

    console.log(books[index].author);

    reloadBookLibrary(books);
  };
}

function reloadBookLibrary(books) {
  document.getElementById("collection-grid").innerHTML = "";

  for (let i = 0; i < books.length; i++) {
    document
      .getElementById("collection-grid")
      .appendChild(generateBookPanel(books[i]));
  }
}

function realoadBookLibraryFiltered(event) {
  const searchTerm = event.target.value.toLowerCase();
  console.log(searchTerm);

  let filteredBooks = books.filter((book) => {
    return (
      book.title.toLowerCase().includes(searchTerm) ||
      book.author.toLowerCase().includes(searchTerm)
    );
  });

  reloadBookLibrary(filteredBooks);
}

addBtn.onclick = () => {
  modal.classList.add("show");

  scrollForm.onsubmit = (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const description = document.getElementById("description").value;

    const book = new Book(title, author, description);

    collectionGrid.appendChild(generateBookPanel(book));
    books.push(book);

    reloadBookLibrary(books);
    modal.classList.remove("show");
  };
};

closeBtn.onclick = () => {
  modal.classList.remove("show");
};

window.onclick = (event) => {
  if (event.target == modal) {
    modal.classList.remove("show");
  }
};

searchInput.addEventListener("input", realoadBookLibraryFiltered);

reloadBookLibrary(books);
