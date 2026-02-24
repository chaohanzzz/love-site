// ==================== 全局配置 ====================
// 恋爱开始日期（请修改为你们的实际日期）
const LOVE_START_DATE = new Date('2024-03-01');

// ==================== 天数计数器 ====================
function updateDaysCounter() {
    const today = new Date();
    const diffTime = Math.abs(today - LOVE_START_DATE);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    const counterElement = document.getElementById('daysCounter');
    if (counterElement) {
        // 添加数字增长动画效果
        animateCounter(counterElement, 0, diffDays, 2000);
    }
}

// 数字增长动画
function animateCounter(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// ==================== 平滑滚动导航 ====================
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==================== 移动端菜单切换 ====================
function initHamburgerMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        // 点击菜单项后关闭菜单
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
}

// ==================== 滚动动画观察器 ====================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // 观察所有需要动画的元素
    const animatedElements = document.querySelectorAll(
        '.photo-card, .timeline-item, .travel-card, .message-card'
    );
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// ==================== 留言表单处理 ====================
function initMessageForm() {
    const messageForm = document.getElementById('messageForm');
    
    if (messageForm) {
        messageForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('messageName').value;
            const content = document.getElementById('messageContent').value;
            
            if (name && content) {
                // 创建新留言卡片
                addMessageCard(name, content);
                
                // 清空表单
                messageForm.reset();
                
                // 显示成功提示
                showNotification('留言发送成功！💕');
            }
        });
    }
}

// 添加留言卡片
function addMessageCard(name, content) {
    const messagesGrid = document.getElementById('messagesGrid');
    if (!messagesGrid) return;
    
    const today = new Date();
    const dateStr = formatDate(today);
    
    // 随机选择背景渐变色
    const gradients = [
        'linear-gradient(135deg, #ffeef8 0%, #ffe5f1 100%)',
        'linear-gradient(135deg, #f5f0ff 0%, #ede7ff 100%)',
        'linear-gradient(135deg, #fff5f5 0%, #ffe5e5 100%)',
        'linear-gradient(135deg, #fffbf0 0%, #fff5e1 100%)'
    ];
    
    const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];
    
    const messageCard = document.createElement('div');
    messageCard.className = 'message-card';
    messageCard.style.background = randomGradient;
    messageCard.style.opacity = '0';
    messageCard.style.transform = 'translateY(30px)';
    
    messageCard.innerHTML = `
        <div class="message-header">
            <span class="message-name">${escapeHtml(name)}</span>
            <span class="message-date">${dateStr}</span>
        </div>
        <p class="message-content">${escapeHtml(content)}</p>
    `;
    
    messagesGrid.insertBefore(messageCard, messagesGrid.firstChild);
    
    // 触发动画
    setTimeout(() => {
        messageCard.style.transition = 'all 0.6s ease';
        messageCard.style.opacity = '1';
        messageCard.style.transform = 'translateY(0)';
    }, 100);
}

// 格式化日期
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}.${month}.${day}`;
}

// HTML 转义（防止 XSS）
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 显示通知
function showNotification(message) {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 24px;
        background: var(--accent-pink);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 2000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // 3秒后移除
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ==================== 照片墙数据管理 ====================
// 照片数据（可以修改为你自己的照片）
const photoData = [
    {
        image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=400&h=500&fit=crop',
        date: '2024.02.14',
        desc: '我们的第一次约会'
    },
    {
        image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400&h=500&fit=crop',
        date: '2024.05.20',
        desc: '海边的浪漫时光'
    },
    {
        image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=400&h=500&fit=crop',
        date: '2024.08.15',
        desc: '一起看日落'
    },
    {
        image: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=400&h=500&fit=crop',
        date: '2024.10.10',
        desc: '秋天的童话'
    },
    {
        image: 'https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?w=400&h=500&fit=crop',
        date: '2024.12.25',
        desc: '浪漫的圣诞节'
    },
    {
        image: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=400&h=500&fit=crop',
        date: '2025.01.01',
        desc: '新年的第一天'
    }
];

// 动态加载照片（可选功能）
function loadPhotos() {
    const photoGrid = document.getElementById('photoGrid');
    if (!photoGrid) return;
    
    // 如果需要动态加载，可以清空现有内容后重新生成
    // photoGrid.innerHTML = '';
    
    // photoData.forEach((photo, index) => {
    //     const photoCard = createPhotoCard(photo, index);
    //     photoGrid.appendChild(photoCard);
    // });
}

function createPhotoCard(photo, index) {
    const card = document.createElement('div');
    card.className = 'photo-card';
    card.style.animationDelay = `${index * 0.1}s`;
    
    card.innerHTML = `
        <div class="photo-image">
            <img src="${photo.image}" alt="${photo.desc}">
        </div>
        <div class="photo-info">
            <div class="photo-date">${photo.date}</div>
            <div class="photo-desc">${photo.desc}</div>
        </div>
    `;
    
    return card;
}

// ==================== Google Maps 集成 ====================
function initGoogleMap() {
    // 如果需要嵌入 Google My Maps，在这里添加代码
    // 参考：https://developers.google.com/maps/documentation/javascript/overview
    
    const mapElement = document.getElementById('travelMap');
    if (!mapElement) return;
    
    // 示例：嵌入 Google My Maps iframe
    // const myMapUrl = 'YOUR_GOOGLE_MY_MAPS_EMBED_URL';
    // mapElement.innerHTML = `<iframe src="${myMapUrl}" width="100%" height="100%" frameborder="0" style="border:0"></iframe>`;
}

// ==================== Google Calendar 集成 ====================
function initGoogleCalendar() {
    // 如果需要嵌入 Google Calendar，在这里添加代码
    
    const calendarElement = document.querySelector('.calendar-wrapper');
    if (!calendarElement) return;
    
    // 示例：嵌入 Google Calendar iframe
    // 1. 打开 Google Calendar
    // 2. 点击日历设置 → 集成日历
    // 3. 复制嵌入代码中的 src URL
    // const calendarUrl = 'YOUR_GOOGLE_CALENDAR_EMBED_URL';
    // calendarElement.innerHTML = `<iframe src="${calendarUrl}" style="border: 0" width="100%" height="600" frameborder="0" scrolling="no"></iframe>`;
}

// ==================== 添加通知动画样式 ====================
function addNotificationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
        
        .nav-menu.active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            padding: 1rem;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
    `;
    document.head.appendChild(style);
}

// ==================== 页面加载完成后初始化 ====================
document.addEventListener('DOMContentLoaded', () => {
    // 初始化天数计数器
    updateDaysCounter();
    
    // 初始化平滑滚动
    initSmoothScroll();
    
    // 初始化移动端菜单
    initHamburgerMenu();
    
    // 初始化滚动动画
    initScrollAnimations();
    
    // 初始化留言表单
    initMessageForm();
    
    // 初始化照片墙（如果需要动态加载）
    // loadPhotos();
    
    // 初始化地图（如果需要）
    // initGoogleMap();
    
    // 初始化日历（如果需要）
    // initGoogleCalendar();
    
    // 添加通知动画样式
    addNotificationStyles();
    
    console.log('💕 恋爱纪念册初始化完成！');
});

// ==================== 导出函数（如果需要在其他地方使用）====================
window.LoveSite = {
    updateDaysCounter,
    addMessageCard,
    showNotification,
    formatDate
};
