// Статистика по заметкам.

function countNotes(notes) {
  return notes.length;
}

function countChars(notes) {
  return notes.reduce((sum, note) => sum + note.length, 0);
}

function describe(notes) {
  if (notes.length === 0) return "Заметок нет.";
  return `Заметок: ${countNotes(notes)}, символов: ${countChars(notes)}`;
}

module.exports = { countNotes, countChars, describe };
