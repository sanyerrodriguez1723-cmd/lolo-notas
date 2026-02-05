// ===== ELEMENTOS =====
const notesList = document.getElementById("notesList");
const noteInput = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");

// ===== ESTADO =====
let selectedColor = "blue";
let notes = JSON.parse(localStorage.getItem("notes")) || [];

// ===== TAGS (COLORES) =====
document.querySelectorAll(".tag").forEach(tag => {
  tag.addEventListener("click", () => {
    document.querySelectorAll(".tag").forEach(t =>
      t.classList.remove("active")
    );
    tag.classList.add("active");
    selectedColor = tag.dataset.color;
  });
});

// ===== RENDER =====
function renderNotes() {
  notesList.innerHTML = "";

  notes.forEach((note, index) => {
    const li = document.createElement("li");
    li.className = `note ${note.color}`;

    li.innerHTML = `
      <div class="note-content" onclick="openNote(${index})">
        <strong>${note.text}</strong>
        <div class="date">${note.date}</div>
      </div>
      <button class="delete-btn" onclick="deleteNote(${index})">✕</button>
    `;

    notesList.appendChild(li);
  });
}

// ===== AGREGAR NOTA =====
function addNote() {
    if (navigator.vibrate) {
  navigator.vibrate(20);
}

  if (noteInput.value.trim() === "") return;

  const now = new Date();
  const formattedDate =
    now.toLocaleDateString("es-ES") +
    " " +
    now.toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit"
    });

  notes.unshift({
    text: noteInput.value,
    date: formattedDate,
    color: selectedColor
  });

  localStorage.setItem("notes", JSON.stringify(notes));
  noteInput.value = "";
  renderNotes();
  document.querySelector(".main").classList.add("saved-flash");

setTimeout(() => {
  document.querySelector(".main").classList.remove("saved-flash");
}, 600);

}

// ===== ABRIR NOTA =====
function openNote(index) {
  alert(
    `${notes[index].text}\n\nCreada: ${notes[index].date}`
  );
}

// ===== BORRAR NOTA =====
function deleteNote(index) {
  if (!confirm("¿Eliminar esta nota?")) return;

  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  renderNotes();
}

// ===== EVENTOS =====
addBtn.addEventListener("click", addNote);

noteInput.addEventListener("keypress", e => {
  if (e.key === "Enter") addNote();
});

// ===== INIT =====
renderNotes();





