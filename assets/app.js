/*
 * Phần dùng chung: tài khoản, phân quyền, lưu kết quả.
 * BẢN DEMO: dữ liệu được lưu trong trình duyệt (localStorage), chưa có máy chủ.
 * Khi làm bản thật, các hàm trong file này sẽ được thay bằng lời gọi tới máy chủ / cơ sở dữ liệu.
 */
const EE = (() => {
  const KEYS = { users: "ee_users", session: "ee_session", results: "ee_results" };

  const ROLES = {
    admin: { label: "Quản trị viên", badge: "bad" },
    teacher: { label: "Giáo viên", badge: "warn" },
    student: { label: "Học viên", badge: "ok" }
  };

  const SKILLS = {
    listening: { label: "Nghe", en: "Listening", icon: "🎧" },
    speaking: { label: "Nói", en: "Speaking", icon: "🎤" },
    reading: { label: "Đọc", en: "Reading", icon: "📖" },
    writing: { label: "Viết", en: "Writing", icon: "✍️" }
  };

  const SEED_USERS = [
    { id: "u1", name: "Quản trị viên", username: "admin", password: "admin123", role: "admin", group: "" },
    { id: "u2", name: "Ms. Lan", username: "giaovien", password: "gv123", role: "teacher", group: "" },
    { id: "u3", name: "Nguyễn Văn A", username: "hocvien", password: "hv123", role: "student", group: "Business English" },
    { id: "u4", name: "Trần Thị B", username: "hocvien2", password: "hv123", role: "student", group: "Daily Conversation" }
  ];

  const read = (key, fallback) => {
    try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (e) { alert("Bộ nhớ trình duyệt đã đầy, không lưu được dữ liệu. Hãy xóa bớt bài làm cũ."); return false; }
  };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  // Chống chèn mã HTML khi hiển thị dữ liệu người dùng nhập
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Người dùng ---------- */
  function users() {
    let list = read(KEYS.users, null);
    if (!Array.isArray(list) || !list.length) { list = SEED_USERS; write(KEYS.users, list); }
    return list;
  }
  const saveUsers = list => write(KEYS.users, list);
  const findUser = id => users().find(u => u.id === id);

  function addUser({ name, username, password, role, group }) {
    const list = users();
    username = username.trim().toLowerCase();
    if (!name.trim() || !username || !password) return "Vui lòng nhập đủ họ tên, tên đăng nhập và mật khẩu.";
    if (list.some(u => u.username === username)) return "Tên đăng nhập đã tồn tại.";
    list.push({ id: uid(), name: name.trim(), username, password, role, group: group.trim() });
    saveUsers(list);
    return null;
  }
  function updateUser(id, patch) {
    const list = users().map(u => (u.id === id ? { ...u, ...patch } : u));
    saveUsers(list);
  }
  function deleteUser(id) {
    saveUsers(users().filter(u => u.id !== id));
    saveResults(results().filter(r => r.userId !== id));
  }

  /* ---------- Đăng nhập & phân quyền ---------- */
  function login(username, password) {
    const u = users().find(x => x.username === username.trim().toLowerCase() && x.password === password);
    if (!u) return null;
    write(KEYS.session, { userId: u.id, at: Date.now() });
    return u;
  }
  function logout() {
    localStorage.removeItem(KEYS.session);
    location.href = "login.html";
  }
  function current() {
    const s = read(KEYS.session, null);
    return s ? findUser(s.userId) || null : null;
  }
  // Gọi ở đầu mỗi trang cần đăng nhập. roles: danh sách vai trò được phép vào trang.
  function requireRole(roles) {
    const u = current();
    if (!u) { location.replace("login.html"); throw new Error("not logged in"); }
    if (roles && !roles.includes(u.role)) {
      alert("Tài khoản của bạn không có quyền truy cập trang này.");
      location.replace("dashboard.html");
      throw new Error("forbidden");
    }
    return u;
  }

  /* ---------- Kết quả bài kiểm tra ---------- */
  const results = () => read(KEYS.results, []);
  const saveResults = list => write(KEYS.results, list);
  function addResult(r) {
    const list = results();
    const rec = { id: uid(), date: new Date().toISOString(), feedback: "", ...r };
    list.push(rec);
    return saveResults(list) ? rec : null;
  }
  function updateResult(id, patch) {
    saveResults(results().map(r => (r.id === id ? { ...r, ...patch } : r)));
  }
  function deleteResult(id) { saveResults(results().filter(r => r.id !== id)); }

  // Bài mới nhất của 1 học viên cho 1 kỹ năng
  function latest(userId, skill) {
    return results().filter(r => r.userId === userId && r.skill === skill)
      .sort((a, b) => b.date.localeCompare(a.date))[0] || null;
  }

  // Ước lượng trình độ CEFR từ điểm trung bình thang 10
  function level(score10) {
    if (score10 == null) return "–";
    if (score10 < 3) return "A1";
    if (score10 < 5) return "A2";
    if (score10 < 6.5) return "B1";
    if (score10 < 8) return "B2";
    if (score10 < 9.2) return "C1";
    return "C2";
  }

  const fmtDate = iso => new Date(iso).toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" });
  const fmtScore = s => (s == null ? "–" : (Math.round(s * 10) / 10).toString().replace(".", ","));

  function statusBadge(r) {
    if (!r) return '<span class="badge">Chưa làm</span>';
    if (r.status === "pending") return '<span class="badge warn">Chờ chấm</span>';
    return '<span class="badge ok">Đã chấm</span>';
  }
  const roleBadge = role => `<span class="badge ${ROLES[role].badge}">${ROLES[role].label}</span>`;

  /* ---------- Thanh trên cùng ---------- */
  function renderTopbar(user) {
    const el = document.getElementById("topbar");
    if (!el) return;
    el.className = "topbar";
    el.innerHTML = `
      <div class="container">
        <a href="dashboard.html" class="logo">English <span>Evolution</span></a>
        <div class="userbox">
          <div class="name"><b>${esc(user.name)}</b><br>${roleBadge(user.role)}</div>
          <div class="avatar">${esc(user.name.trim().split(" ").pop()[0] || "?").toUpperCase()}</div>
          <button class="btn btn-outline btn-sm" id="logout-btn">Đăng xuất</button>
        </div>
      </div>`;
    document.getElementById("logout-btn").onclick = logout;
  }

  function resetDemo() {
    Object.values(KEYS).forEach(k => localStorage.removeItem(k));
    location.href = "login.html";
  }

  return {
    ROLES, SKILLS, esc, uid,
    users, findUser, addUser, updateUser, deleteUser,
    login, logout, current, requireRole,
    results, addResult, updateResult, deleteResult, latest,
    level, fmtDate, fmtScore, statusBadge, roleBadge, renderTopbar, resetDemo
  };
})();
