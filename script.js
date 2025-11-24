// ===========================================
// BÀI TẬP 1: DANH SÁCH SẢN PHẨM
// ===========================================

// Dữ liệu sản phẩm
const products = [
    { id: 1, name: "Laptop Dell XPS 13", price: "25.990.000đ", category: "Laptop", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80" },
    { id: 2, name: "iPhone 15 Pro Max", price: "34.990.000đ", category: "Smartphone", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80" },
    { id: 3, name: "iPad Air M2", price: "16.990.000đ", category: "Tablet", image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=800&q=80" },
    { id: 4, name: "MacBook Pro M3", price: "45.990.000đ", category: "Laptop", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80" },
    { id: 5, name: "Samsung Galaxy S24", price: "22.990.000đ", category: "Smartphone", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80" },
    { id: 6, name: "AirPods Pro", price: "6.990.000đ", category: "Audio", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80" },
    { id: 7, name: "Apple Watch Series 9", price: "11.990.000đ", category: "Wearable", image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80" }
];

// Hàm hiển thị sản phẩm
function displayProducts(productsToDisplay) {
    const productList = document.getElementById('productList');
    if (!productList) return;
    
    productList.innerHTML = '';
    
    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <h3>${product.name}</h3>
            <p>Danh mục: ${product.category}</p>
            <p class="product-price">${product.price}</p>
        `;
        productList.appendChild(productCard);
    });
}

// Hàm tìm kiếm sản phẩm
function searchProducts() {
    const searchInput = document.getElementById('searchInput');
    const errorMessage = document.getElementById('errorMessage');
    
    if (!searchInput || !errorMessage) return;
    
    // Lấy và làm sạch input (tránh injection)
    const searchTerm = searchInput.value.trim().toLowerCase();
    
    // Ẩn thông báo lỗi trước
    errorMessage.style.display = 'none';
    
    if (searchTerm === '') {
        displayProducts(products);
        return;
    }
    
    // Tìm kiếm không phân biệt hoa thường
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    
    if (filteredProducts.length === 0) {
        errorMessage.textContent = 'Không tìm thấy sản phẩm phù hợp!';
        errorMessage.style.display = 'block';
        displayProducts([]);
    } else {
        displayProducts(filteredProducts);
    }
}

// Khởi tạo bài tập 1
if (document.getElementById('productList')) {
    displayProducts(products);
    
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', searchProducts);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchProducts();
            }
        });
    }
}

// ===========================================
// BÀI TẬP 2: FORM ĐĂNG KÝ
// ===========================================

// Hàm validate email
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Hàm validate mật khẩu
function validatePassword(password) {
    // Ít nhất 8 ký tự, có chữ hoa, chữ thường và số
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const isLongEnough = password.length >= 8;
    
    return hasUpperCase && hasLowerCase && hasNumber && isLongEnough;
}

// Xử lý form đăng ký
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const terms = document.getElementById('terms').checked;
        const successMessage = document.getElementById('successMessage');
        
        // Validate
        if (!name) {
            alert('Vui lòng nhập họ và tên!');
            return;
        }
        
        if (!validateEmail(email)) {
            alert('Email không hợp lệ!');
            return;
        }
        
        if (!validatePassword(password)) {
            alert('Mật khẩu phải có ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường và số!');
            return;
        }
        
        if (!terms) {
            alert('Bạn phải đồng ý với điều khoản!');
            return;
        }
        
        // Lưu vào LocalStorage (không lưu mật khẩu thật)
        const userData = {
            name: name,
            email: email,
            registeredAt: new Date().toISOString()
        };
        
        localStorage.setItem('userData', JSON.stringify(userData));
        
        // Hiển thị thông báo thành công
        successMessage.innerHTML = `
            <strong>Đăng ký thành công!</strong><br>
            Họ tên: ${name}<br>
            Email: ${email}
        `;
        successMessage.style.display = 'block';
        
        // Reset form
        registerForm.reset();
    });
}

// ===========================================
// BÀI TẬP 3: ĐỒNG HỒ ĐẾM NGƯỢC
// ===========================================

let timerInterval = null;
let timeRemaining = 600; // 10 phút = 600 giây

// Hàm format thời gian MM:SS
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

// Hàm cập nhật hiển thị
function updateTimerDisplay() {
    const timerDisplay = document.getElementById('timer');
    if (!timerDisplay) return;
    
    timerDisplay.textContent = formatTime(timeRemaining);
    
    // Thêm animation khi dưới 1 phút
    if (timeRemaining < 60) {
        timerDisplay.classList.add('warning');
    } else {
        timerDisplay.classList.remove('warning');
    }
}

// Hàm bắt đầu đếm ngược
function startTimer() {
    const startBtn = document.getElementById('startBtn');
    
    if (timerInterval) return; // Đã chạy rồi
    
    if (startBtn) {
        startBtn.textContent = 'Đang Chạy...';
        startBtn.disabled = true;
    }
    
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        
        if (timeRemaining <= 0) {
            stopTimer();
            showModal();
        }
    }, 1000);
}

// Hàm dừng timer (tránh memory leak)
function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    
    const startBtn = document.getElementById('startBtn');
    if (startBtn) {
        startBtn.textContent = 'Bắt Đầu';
        startBtn.disabled = false;
    }
}

// Hàm reset timer
function resetTimer() {
    stopTimer();
    timeRemaining = 600;
    updateTimerDisplay();
}

// Hàm hiển thị modal
function showModal() {
    const modal = document.getElementById('modal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

// Hàm đóng modal
function closeModal() {
    const modal = document.getElementById('modal');
    if (modal) {
        modal.style.display = 'none';
    }
    resetTimer();
}

// Khởi tạo bài tập 3
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const closeModalBtn = document.getElementById('closeModal');

if (startBtn) {
    startBtn.addEventListener('click', startTimer);
}

if (resetBtn) {
    resetBtn.addEventListener('click', resetTimer);
}

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
}

// ===========================================
// FORM LIÊN HỆ
// ===========================================

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const message = document.getElementById('message').value.trim();
        
        if (!name || !email || !message) {
            alert('Vui lòng điền đầy đủ thông tin!');
            return;
        }
        
        if (!validateEmail(email)) {
            alert('Email không hợp lệ!');
            return;
        }
        
        alert('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất có thể.');
        contactForm.reset();
    });
}