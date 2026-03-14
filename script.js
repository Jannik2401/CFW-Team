let curr = localStorage.getItem('currentUser');
let users = JSON.parse(localStorage.getItem('teamData')) || [{u: "jannik", p: "12345", role: "Owner"}];
let chat = JSON.parse(localStorage.getItem('chatMsgs')) || [];
let pms = JSON.parse(localStorage.getItem('privateMsgs')) || [];
let todos = JSON.parse(localStorage.getItem('todos')) || [];

function init() {
    if (!localStorage.getItem('isLoggedIn')) { window.location.replace("index.html"); return; }
    document.getElementById('user-display').innerText = curr.toUpperCase();
    if (curr === "jannik") document.getElementById('admin-nav').style.display = "block";
    updateUserSelect(); render();
}
function show(id) { document.querySelectorAll('.module').forEach(m => m.classList.remove('active')); document.getElementById('module-' + id).classList.add('active'); }
function updateUserSelect() { document.getElementById('target-user').innerHTML = users.filter(u => u.u !== curr).map(u => `<option value="${u.u}">${u.u}</option>`).join(''); }
function sendMsg() { const i = document.getElementById('chat-input'); if(i.value) { chat.push({u: curr, m: i.value}); localStorage.setItem('chatMsgs', JSON.stringify(chat)); i.value = ''; render(); } }
function sendPrivateMsg() { const t = document.getElementById('target-user').value; const m = document.getElementById('pm-input').value; if (t && m) { pms.push({ from: curr, to: t, text: m }); localStorage.setItem('privateMsgs', JSON.stringify(pms)); document.getElementById('pm-input').value = ''; render(); } }
function addTodo() { const i = document.getElementById('todo-input'); if(i.value) { todos.push({text: i.value, author: curr}); localStorage.setItem('todos', JSON.stringify(todos)); i.value = ''; render(); } }
function createUser() { const n = document.getElementById('new-user').value; const p = document.getElementById('new-pass').value; if(n && p) { users.push({u: n, p: p, role: "User"}); localStorage.setItem('teamData', JSON.stringify(users)); alert("USER ERSTELLT!"); updateUserSelect(); } }
function render() {
    document.getElementById('chat-box').innerHTML = chat.map(c => `<div><b>${c.u}:</b> ${c.m}</div>`).join('');
    document.getElementById('pm-list').innerHTML = pms.filter(p => p.to === curr || p.from === curr).map(p => `<div class="item-row"><b>${p.from} -> ${p.to}:</b> ${p.text}</div>`).join('');
    document.getElementById('todo-list').innerHTML = todos.map(t => `<div class="item-row">${t.text} <small>(${t.author})</small></div>`).join('');
}
function logout() { localStorage.removeItem('isLoggedIn'); localStorage.removeItem('currentUser'); window.location.replace("index.html"); }