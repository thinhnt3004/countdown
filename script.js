// DOM elements
const countdownElement = document.getElementById('countdown');
const targetDateDisplay = document.getElementById('targetDateDisplay');

// Đồng hồ đếm ngược
function updateCountdown() {
    // Thay đổi ngày mục tiêu ở đây (định dạng: 'YYYY-MM-DDTHH:MM:SS')
    // ...existing code...
// Thay đổi ngày mục tiêu ở đây (định dạng: 'YYYY-MM-DD HH:MM:SS')
const targetDate = new Date('2025-10-03 18:00:00').getTime(); // Không có chữ "T"
// ...existing code...
    const now = new Date().getTime();
    const distance = targetDate - now;
    
    if (distance < 0) {
        countdownElement.innerHTML = `
            <h3>Đã đến ngày gặp em!</h3>
            <div class="time-display">
                <span style="color: #ff6b6b; font-size: 2rem;">Hẹn gặp em nhe!! 💕</span>
            </div>
        `;
        return;
    }
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
    
    // Cập nhật hiển thị ngày (format DD/MM/YYYY)
    const targetDateObj = new Date(targetDate);
    const formattedDate = targetDateObj.toLocaleDateString('vi-VN');
    targetDateDisplay.textContent = formattedDate;
}

// Khởi tạo
document.addEventListener('DOMContentLoaded', () => {
    updateCountdown(); // Gọi ngay lập tức
    setInterval(updateCountdown, 1000); // Cập nhật mỗi giây
    console.log('Đồng hồ đếm ngược  ');
});