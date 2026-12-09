// Мини-заметки: добавление, просмотр и статистика.
// Запуск: bun main.js add "текст" | bun main.js list | bun main.js count

const fs = require("node:fs");
const path = require("node:path");
const stats = require("./stats.js");

const file = path.join(__dirname, "notes.txt");

function load() {
  if (!fs.existsSync(file)) return [];
  return fs.readFileSync(file, "utf8").split("\n").filter(Boolean);
}

function save(notes) {
  fs.writeFileSync(file, notes.join("\n") + (notes.length ? "\n" : ""), "utf8");
}

function add(text) {
  const notes = load();
  notes.push(text);
  save(notes);
  console.log("Добавлено:", text);
}

function show() {
  const notes = load();
  if (notes.length === 0) {
    console.log("Список пуст.");
    return;
  }
  notes.forEach((note, i) => console.log(i + 1, "-", note));
}

function count() {
  console.log(stats.describe(load()));
}

function main() {
  const command = process.argv[2];
  const rest = process.argv.slice(3);

  if (!command) {
    console.log("Использование: bun main.js add ТЕКСТ | list | count");
    return;
  }
  if (command === "add") add(rest.join(" "));
  else if (command === "list") show();
  else if (command === "count") count();
  else console.log("Неизвестная команда:", command);
}

main();
