// main.js - ملف الجافاسكريبت للتفاعل

document.addEventListener('DOMContentLoaded', function() {
    // إضافة تأثيرات تفاعلية للكروت
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // إضافة تأثيرات للمجموعات
    const groupItems = document.querySelectorAll('.group-item');
    
    groupItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(-5px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
    
    // إضافة تأثيرات للكلمات المفتاحية
    const keywords = document.querySelectorAll('.keyword');
    
    keywords.forEach(keyword => {
        keyword.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        keyword.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // إضافة تأثير للزر الرجوع
    const backBtn = document.querySelector('.back-btn');
    if (backBtn) {
        backBtn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        backBtn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    }
    
    // إضافة رسالة ترحيب عند تحميل الصفحة الرئيسية
    if (window.location.pathname === '/' || window.location.pathname.endsWith('index.html')) {
        console.log('مرحباً بك في موقع مجتمعات الأعمال المهنية');
    }
    
    // تحسين تجربة المستخدم على الهواتف
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
    } else {
        document.body.classList.add('no-touch-device');
    }
});