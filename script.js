/* =========================================
   MẸO AUTOPLAY: PHÁT NGẦM + BẬT TIẾNG KHI TƯƠNG TÁC
========================================= */
// Tạo đối tượng audio từ file của bạn
const bgAudio = new Audio("assets/wedj.mp4");
bgAudio.loop = true;
bgAudio.volume = 0.75;
bgAudio.muted = true; // Bắt buộc phải muted lúc đầu để trình duyệt cho phép phát

// Cố gắng phát ngay lập tức (lúc này đang tắt tiếng)
bgAudio.play().then(() => {
  console.log("Đã phát ngầm nhạc, chờ tương tác để bật tiếng.");
  // Cập nhật giao diện nếu cần
  document.getElementById("playBtn").textContent = "❚❚";
  document.querySelector(".music-art").classList.add("playing");
  document.getElementById("musicBox").classList.add("playing", "has-played");
}).catch(e => {
  console.log("Trình duyệt chặn hoàn toàn autoplay.");
});

// Lắng nghe tương tác ĐẦU TIÊN của người dùng
const unlockAudio = () => {
  if (bgAudio.muted) {
    bgAudio.muted = false; // Bật tiếng
    bgAudio.play(); // Đảm bảo nhạc đang chạy
  }
  // Gỡ bỏ sự kiện sau khi đã bật tiếng thành công
  document.removeEventListener("click", unlockAudio);
  document.removeEventListener("touchstart", unlockAudio);
  document.removeEventListener("scroll", unlockAudio);
  document.removeEventListener("keydown", unlockAudio);
};

document.addEventListener("click", unlockAudio);
document.addEventListener("touchstart", unlockAudio);
document.addEventListener("scroll", unlockAudio);
document.addEventListener("keydown", unlockAudio);
