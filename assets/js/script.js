// Popup xác nhận gửi form
function showSuccessPopup(message = 'Gửi thành công!') {
  let popup = document.createElement('div');
  popup.className = 'popup-success';
  popup.innerText = message;
  document.body.appendChild(popup);
  setTimeout(() => {
    popup.classList.add('show');
  }, 10);
  setTimeout(() => {
    popup.classList.remove('show');
    setTimeout(() => popup.remove(), 300);
  }, 2000);
}

// Áp dụng cho form trên trang order.html và catering.html
window.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('.order-form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      showSuccessPopup();
      form.reset();
    });
  }
  
  // Header scroll animation
  const header = document.querySelector('.header');
  if (header) {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      if (currentScroll > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      lastScroll = currentScroll;
    });
  }
  
  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe elements that need scroll animations
  const animatedElements = document.querySelectorAll(
    '.about, .reviews, .store-select, .bestseller, .review, .item'
  );
  
  animatedElements.forEach(el => {
    observer.observe(el);
  });
  
  // Add stagger animation to grid items
  const gridItems = document.querySelectorAll('.grid .item');
  gridItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`;
  });
  
  // Add hover sound effect simulation (optional enhancement)
  const buttons = document.querySelectorAll('button, .btn-main');
  buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
      this.style.transition = 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    });
  });
}); 
