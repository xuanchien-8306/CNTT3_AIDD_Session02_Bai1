const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function fail(message) {
  console.error(message);
  process.exit(1);
}

function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { nextId: 1, items: [] };
  }
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.items) || typeof parsed.nextId !== 'number') {
      fail('Lỗi: Dữ liệu todos.json không hợp lệ.');
    }
    return parsed;
  } catch (err) {
    fail(`Lỗi: Không thể đọc dữ liệu (${err.message}).`);
  }
}

function saveData(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
  } catch (err) {
    fail(`Lỗi: Không thể ghi dữ liệu (${err.message}).`);
  }
}

function parseId(raw) {
  if (typeof raw !== 'string' || !/^[1-9]\d*$/.test(raw.trim())) {
    return null;
  }
  const id = Number(raw.trim());
  return Number.isSafeInteger(id) ? id : null;
}

function parseDueDate(raw) {
  if (typeof raw !== 'string') {
    return null;
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
  if (!match) {
    return null;
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }
  return `${match[1]}-${match[2]}-${match[3]}`;
}

function handleAdd(args) {
  let name = null;
  let due = null;

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '--due') {
      if (due !== null) {
        fail('Lỗi: Chỉ được truyền một tùy chọn --due.');
      }
      if (i + 1 >= args.length) {
        fail('Lỗi: Thiếu ngày sau --due (định dạng YYYY-MM-DD).');
      }
      const parsedDue = parseDueDate(args[i + 1]);
      if (parsedDue === null) {
        fail('Lỗi: Ngày hạn không hợp lệ (định dạng YYYY-MM-DD).');
      }
      due = parsedDue;
      i += 1;
    } else if (name === null) {
      name = arg;
    } else {
      fail(`Lỗi: Tham số không hợp lệ "${arg}".`);
    }
  }

  if (typeof name !== 'string' || name.trim() === '') {
    fail('Lỗi: Tên việc không được rỗng.');
  }

  const data = loadData();
  const id = data.nextId;
  data.nextId += 1;
  const item = { id, name, done: false };
  if (due !== null) {
    item.due = due;
  }
  data.items.push(item);
  saveData(data);
  console.log(`Đã thêm #${id}: ${name}`);
}

function handleList() {
  const data = loadData();
  if (data.items.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  const sorted = [...data.items].sort((a, b) => a.id - b.id);
  for (const item of sorted) {
    const mark = item.done ? 'x' : ' ';
    const dueSuffix = item.due ? ` (hạn ${item.due})` : '';
    console.log(`#${item.id} [${mark}] ${item.name}${dueSuffix}`);
  }
}

function handleDone(args) {
  const id = parseId(args[0]);
  if (id === null) {
    fail('Lỗi: Số thứ tự việc không hợp lệ.');
  }
  const data = loadData();
  const item = data.items.find((t) => t.id === id);
  if (!item) {
    fail(`Lỗi: Không tìm thấy việc #${id}.`);
  }
  item.done = true;
  saveData(data);
  console.log(`Đã xong #${item.id}: ${item.name}`);
}

function handleRename(args) {
  const id = parseId(args[0]);
  if (id === null) {
    fail('Lỗi: Số thứ tự việc không hợp lệ.');
  }
  const newName = args[1];
  if (typeof newName !== 'string' || newName.trim() === '') {
    fail('Lỗi: Tên việc không được rỗng.');
  }
  const data = loadData();
  const item = data.items.find((t) => t.id === id);
  if (!item) {
    fail(`Lỗi: Không tìm thấy việc #${id}.`);
  }
  item.name = newName;
  saveData(data);
  console.log(`Đã đổi tên #${item.id}: ${item.name}`);
}

function handleDelete(args) {
  if (args.length > 1) {
    fail('Lỗi: Lệnh delete chỉ nhận một số thứ tự việc.');
  }
  const id = parseId(args[0]);
  if (id === null) {
    fail('Lỗi: Số thứ tự việc không hợp lệ.');
  }
  const data = loadData();
  const index = data.items.findIndex((t) => t.id === id);
  if (index === -1) {
    fail(`Lỗi: Không tìm thấy việc #${id}.`);
  }
  const [removed] = data.items.splice(index, 1);
  saveData(data);
  console.log(`Đã xóa #${removed.id}: ${removed.name}`);
}

function main() {
  const [command, ...args] = process.argv.slice(2);
  switch (command) {
    case 'add':
      handleAdd(args);
      break;
    case 'list':
      handleList();
      break;
    case 'done':
      handleDone(args);
      break;
    case 'rename':
      handleRename(args);
      break;
    case 'delete':
      handleDelete(args);
      break;
    default:
      fail('Lỗi: Lệnh không hợp lệ. Dùng: node todo.js <add|list|done|rename|delete> [tham số]');
  }
}

main();
