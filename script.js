let curr = localStorage.getItem('currentUser');
let users = JSON.parse(localStorage.getItem('teamData')) || [{u: "jannik", p: "12345", role: "Owner"}];
let chat = JSON.parse(localStorage.getItem('chatMsgs')) || [];
let pms = JSON.parse(localStorage.getItem('privateMsgs')) || [];
let todos = JSON.parse(localStorage.getItem('todos')) || [];

function init() {
    if (!localStorage.getItem('isLoggedIn')) { window.location.replace("index.html"); return; }
    
    document.getElementById('user-display').innerText = curr ? curr.toUpperCase() : "GUEST";
    
    // Admin Panel Sichtbarkeit prüfen (mit toLowerCase für Sicherheit)
    if (curr && curr.toLowerCase() === "jannik") {
        document.getElementById('admin-nav').style.display = "block";
    }
    
    updateUserSelect();
    render();
}

function show(id) {
    document.querySelectorAll('.module').forEach(m => m.classList.remove('active'));
    let target = document.getElementById('module-' + id);
    if (target) target.classList.add('active');
}

function toggleStatus(username) {
    let user = users.find(u => u.u === username);
    if(user) {
        user.active = (user.active === false);
        localStorage.setItem('teamData', JSON.stringify(users));
        render();
    }
}

function showPassword(username) {
    let user = users.find(u => u.u === username);
    if(user) alert("Passwort für " + username + ": " + user.p);
}

function render() {
    document.getElementById('chat-box').innerHTML = chat.map(c => `<div><b>${c.u}:</b> ${c.m}</div>`).join('');
    document.getElementById('pm-list').innerHTML = pms.filter(p => p.to === curr || p.from === curr).map(p => `<div class="item-row"><b>${p.from} -> ${p.to}:</b> ${p.text}</div>`).join('');
    document.getElementById('todo-list').innerHTML = todos.map(t => `<div class="item-row">${t.text} (${t.author})</div>`).join('');

    let container = document.getElementById('user-table-container');
    if (container) {
        container.innerHTML = `<table><tr><th>User</th><th>Status</th><th>Aktionen</th></tr>` +
        users.map(u => `
        <tr>
            <td>${u.u}</td>
            <td>${u.active !== false ? '✅ Aktiv' : '❌ Deaktiviert'}</td>
            <td>
                <button onclick="toggleStatus('${u.u}')">${u.active !== false ? 'Deaktivieren' : 'Aktivieren'}</button>
                <button onclick="showPassword('${u.u}')">Passwort</button>
            </td>
        </tr>`).join('') + `</table>`;
    }
}

function createUser() {
    const n = document.getElementById('new-user').value;
    const p = document.getElementById('new-pass').value;
    if(n && p) {
        users.push({u: n, p: p, role: "User", active: true});
        localStorage.setItem('teamData', JSON.stringify(users));
        alert("USER ERSTELLT!");
        updateUserSelect();
        render();
    }
}

function updateUserSelect() {
    let select = document.getElementById('target-user');
    if(select) select.innerHTML = users.filter(u => u.u !== curr).map(u => `<option value="${u.u}">${u.u}</option>`).join('');
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    window.location.replace("index.html");
}

function sendMsg() { const i = document.getElementById('chat-input'); if(i.value) { chat.push({u: curr, m: i.value}); localStorage.setItem('chatMsgs', JSON.stringify(chat)); i.value = ''; render(); } }
function sendPrivateMsg() { const t = document.getElementById('target-user').value; const m = document.getElementById('pm-input').value; if (t && m) { pms.push({ from: curr, to: t, text: m }); localStorage.setItem('privateMsgs', JSON.stringify(pms)); document.getElementById('pm-input').value = ''; render(); } }
function addTodo() { const i = document.getElementById('todo-input'); if(i.value) { todos.push({text: i.value, author: curr}); localStorage.setItem('todos', JSON.stringify(todos)); i.value = ''; render(); } }