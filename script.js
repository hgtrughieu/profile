/* =========================
   EASY CONFIG
   Chỉnh sửa thông tin tại đây.
========================= */
const CONFIG = {
  name: "Hoàng Trung Hiếu",
  username: "@hgtrughieu",
  avatar: "https://i.ibb.co/GQrkq4b7/avt.jpg",
  bio: "Just a Young Normal Dev",
  location: "VietNamese",
  roles: ["Python", "Vibe Coding"],
  skills: ["Python", "Vibe Coding"],
  bgMedia: "assets/bg.mp4",
  socials: [
    { icon: "◈", name: "Discord", desc: "Nhắn tin trực tiếp qua Discord", url: "https://discord.com/users/1319324532628131840" },
    { icon: "f", name: "Facebook", desc: "facebook.com/hoangtrunghieu307210", url: "https://www.facebook.com/hoangtrunghieu307210/" }
  ],
  projects: [
    {
      icon: "📝",
      title: "Thi Thử",
      desc: "Ôn luyện & thi thử trắc nghiệm offline-first, đồng bộ tài khoản đa thiết bị.",
      url: "https://study.2sizdev.fun/"
    },
    {
      icon: "🌸",
      title: "11A1 Celebration",
      desc: "Trang web kỷ niệm & chúc mừng 20/10 tương tác dành cho tập thể 11A1.",
      url: "https://11a1.2sizdev.fun/"
    }
  ],
  song: {
    title: "Wedj",
    artist: "Hoàng Trung Hiếu",
    file: "assets/wedj.mp4"
  },
  payment: {
    bank: "",
    bankName: "QR Thanh Toán",
    account: "",
    owner: "Hoàng Trung Hiếu",
    note: "QR nhận tiền từ mọi ứng dụng chuyển tiền",
    qrImage: "assets/qr.png?v=4"
  }
};

/* Toast helper */
let toastTimer = null;
const toast = document.getElementById("toast");
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

/* Optional custom animated background */
if (CONFIG.bgMedia) {
  const bgScene = document.getElementById("bgScene");
  const isVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(CONFIG.bgMedia);
  if (isVideo) {
    const v = document.getElementById("bgVideo");
    v.src = CONFIG.bgMedia;
    v.hidden = false;
    v.play().catch(() => {});
  } else {
    const img = document.getElementById("bgImage");
    img.src = CONFIG.bgMedia;
    img.hidden = false;
  }
  bgScene.classList.add("has-media");
}

/* Floating motes */
const motesBox = document.getElementById("motes");
if (motesBox && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 10; i++) {
    const m = document.createElement("i");
    const size = 3 + Math.random() * 4;
    m.className = "mote";
    m.style.width = size + "px";
    m.style.height = size + "px";
    m.style.left = (6 + Math.random() * 88) + "%";
    m.style.animationDuration = (14 + Math.random() * 14) + "s";
    m.style.animationDelay = (-Math.random() * 22) + "s";
    m.style.setProperty("--drift-x", ((Math.random() - 0.5) * 64).toFixed(0) + "px");
    m.style.setProperty("--mote-alpha", (0.35 + Math.random() * 0.4).toFixed(2));
    frag.appendChild(m);
  }
  motesBox.appendChild(frag);
}

/* Profile data */
document.title = `${CONFIG.name} — Developer`;
document.getElementById("name").textContent = CONFIG.name;
document.getElementById("footerName").textContent = CONFIG.name;
document.getElementById("username").textContent = CONFIG.username;
document.getElementById("avatar").src = CONFIG.avatar;
document.getElementById("bio").textContent = CONFIG.bio;
document.getElementById("location").textContent = CONFIG.location;
document.getElementById("stackInline").textContent = CONFIG.skills.join(" · ");
document.getElementById("songTitle").textContent = CONFIG.song.title;
document.getElementById("songArtist").textContent = CONFIG.song.artist;

const socialsEl = document.getElementById("socials");
if (socialsEl) {
  CONFIG.socials.forEach(s => {
    const a = document.createElement("a");
    a.className = "project";
    a.href = s.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.innerHTML = `<div class="project-top"><span class="project-icon">${s.icon}</span><span class="project-arrow">↗</span></div><h3>${s.name}</h3><p>${s.desc || s.url}</p>`;
    socialsEl.appendChild(a);
  });
}

const projectsEl = document.getElementById("projects");
if (projectsEl) {
  CONFIG.projects.forEach(p => {
    const a = document.createElement("a");
    a.className = "project";
    a.href = p.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.innerHTML = `<div class="project-top"><span class="project-icon">${p.icon}</span><span class="project-arrow">↗</span></div><h3>${p.title}</h3><p>${p.desc}</p>`;
    projectsEl.appendChild(a);
  });
}

/* Payment & QR */
const pay = CONFIG.payment;
const qrUrl = pay.qrImage ||
  `https://img.vietqr.io/image/${encodeURIComponent(pay.bank)}-${encodeURIComponent(pay.account)}-qr_only.png?accountName=${encodeURIComponent(pay.owner)}`;

document.getElementById("payBank").textContent = pay.bankName;
document.getElementById("payOwner").textContent = pay.owner;
document.getElementById("payNote").textContent = pay.note;
document.getElementById("payQr").src = qrUrl;

const payAccRow = document.getElementById("payAccRow");
if (pay.account) {
  document.getElementById("payAccount").textContent = pay.account;
  payAccRow.hidden = false;
} else {
  payAccRow.hidden = true;
}

document.getElementById("copyAccBtn").onclick = async () => {
  if (!pay.account) return;
  try {
    await navigator.clipboard.writeText(pay.account);
    showToast("Đã copy số tài khoản");
  } catch {
    showToast("Không thể copy tự động");
  }
};

const qrModal = document.getElementById("qrModal");
const modalQr = document.getElementById("modalQr");
const modalCaption = document.getElementById("modalCaption");

function openQrModal() {
  modalQr.src = qrUrl;
  modalCaption.textContent = [pay.owner, pay.account, pay.note].filter(Boolean).join(" · ");
  qrModal.classList.add("open");
  qrModal.setAttribute("aria-hidden", "false");
}

function closeQrModal() {
  qrModal.classList.remove("open");
  qrModal.setAttribute("aria-hidden", "true");
}

document.getElementById("qrThumb").onclick = openQrModal;
document.getElementById("openQrBtn").onclick = openQrModal;
document.getElementById("closeModal").onclick = closeQrModal;
qrModal.onclick = (e) => { if (e.target === qrModal) closeQrModal(); };
window.addEventListener("keydown", (e) => { if (e.key === "Escape") closeQrModal(); });

/* Typing effect */
const typingEl = document.getElementById("typing");
let roleIndex = 0, charIndex = 0, deleting = false;
function typeLoop() {
  const word = CONFIG.roles[roleIndex];
  typingEl.textContent = word.slice(0, charIndex);
  if (!deleting) {
    charIndex++;
    if (charIndex > word.length) {
      deleting = true;
      return setTimeout(typeLoop, 1600);
    }
  } else {
    charIndex--;
    if (charIndex < 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % CONFIG.roles.length;
      charIndex = 0;
    }
  }
  setTimeout(typeLoop, deleting ? 45 : 85);
}
typeLoop();

/* Local time & Year */
function updateTime() {
  document.getElementById("localTime").textContent =
    new Intl.DateTimeFormat("vi-VN", { hour: "2-digit", minute: "2-digit" }).format(new Date());
}
updateTime();
setInterval(updateTime, 30000);
document.getElementById("year").textContent = new Date().getFullYear();

/* Share */
document.getElementById("shareBtn").onclick = async () => {
  try {
    if (navigator.share) {
      await navigator.share({ title: document.title, url: location.href });
    } else {
      await navigator.clipboard.writeText(location.href);
      showToast("Đã copy link profile");
    }
  } catch {}
};

/* =========================================
   MUSIC PLAYER & MUTED AUTOPLAY TRICK
========================================= */
const DEFAULT_VOLUME = 0.75;
let audio = null;
const playBtn = document.getElementById("playBtn");
const musicArt = document.querySelector(".music-art");
const musicBox = document.getElementById("musicBox");
const progressBar = document.getElementById("progressBar");
const progressWrap = document.getElementById("progressWrap");
const volSlider = document.getElementById("volSlider");
const volBtn = document.getElementById("volBtn");
let prevVolume = DEFAULT_VOLUME;

function setVolUI(v) {
  volSlider.value = v;
  volSlider.style.setProperty("--vol-percent", Math.round(v * 100) + "%");
  volBtn.textContent = v === 0 ? "🔇" : v < 0.5 ? "🔉" : "🔊";
}

if (CONFIG.song.file) {
  audio = new Audio(CONFIG.song.file);
  audio.loop = true;
  audio.volume = DEFAULT_VOLUME;
  
  // MẸO AUTOPLAY: Bắt đầu ở trạng thái CÂM (Muted) để trình duyệt cho phép phát
  audio.muted = true; 
  setVolUI(0); // Hiển thị UI đang tắt tiếng

  // Cố gắng phát nhạc ngay lập tức (Lúc này trình duyệt CHO PHÉP vì đang muted)
  audio.play().then(() => {
    // Nếu phát thành công, cập nhật UI thành nút Pause
    playBtn.textContent = "❚❚";
    musicArt.classList.add("playing");
    musicBox.classList.add("playing", "has-played");
  }).catch((e) => {
    console.log("Trình duyệt chặn autoplay hoàn toàn:", e);
  });

  // Lắng nghe tương tác đầu tiên của người dùng để MỞ ÂM THANH
  const unmuteOnInteraction = () => {
    if (audio.muted) {
      audio.muted = false; // Bật tiếng
      setVolUI(DEFAULT_VOLUME); // Cập nhật thanh trượt âm lượng
    }
    // Phát xong thì gỡ bỏ các sự kiện để không bị lặp lại
    document.removeEventListener("click", unmuteOnInteraction);
    document.removeEventListener("touchstart", unmuteOnInteraction);
    document.removeEventListener("scroll", unmuteOnInteraction);
    document.removeEventListener("keydown", unmuteOnInteraction);
  };

  // Gắn sự kiện vào toàn bộ trang web
  document.addEventListener("click", unmuteOnInteraction);
  document.addEventListener("touchstart", unmuteOnInteraction);
  document.addEventListener("scroll", unmuteOnInteraction);
  document.addEventListener("keydown", unmuteOnInteraction);

  // Xử lý thanh tiến trình
  audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
      progressBar.style.width = (audio.currentTime / audio.duration) * 100 + "%";
    }
  });
  
  audio.onplay = () => {
    playBtn.textContent = "❚❚";
    musicArt.classList.add("playing");
    musicBox.classList.add("playing", "has-played");
  };
  
  audio.onpause = () => {
    playBtn.textContent = "▶";
    musicArt.classList.remove("playing");
    musicBox.classList.remove("playing");
  };

  progressWrap.onclick = (e) => {
    if (!audio || !audio.duration) return;
    const r = progressWrap.getBoundingClientRect();
    audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
  };
}

volSlider.addEventListener("input", (e) => {
  const val = parseFloat(e.target.value);
  if (audio) {
    audio.volume = val;
    audio.muted = false; // Kéo thanh âm lượng là tự động mở tiếng
  }
  if (val > 0) prevVolume = val;
  setVolUI(val);
});

volBtn.onclick = (e) => {
  e.stopPropagation(); // Ngăn sự kiện click lan ra ngoài (tránh kích hoạt unmuteOnInteraction sai)
  if (!audio) return;
  if (audio.volume > 0) {
    prevVolume = audio.volume;
    audio.volume = 0;
    setVolUI(0);
  } else {
    const restore = prevVolume > 0 ? prevVolume : DEFAULT_VOLUME;
    audio.volume = restore;
    setVolUI(restore);
  }
};

playBtn.onclick = (e) => {
  e.stopPropagation();
  if (!audio) {
    playBtn.textContent = "✕";
    return;
  }
  musicBox.classList.add("has-played");
  if (audio.paused) {
    audio.play().catch(() => {});
  } else {
    audio.pause();
  }
};
