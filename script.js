document.addEventListener('DOMContentLoaded', () => {
    // Animate circular progress bars on load
    const circles = document.querySelectorAll('.circle');
    
    // Initial state
    circles.forEach(circle => {
        circle.style.strokeDasharray = '0, 100';
    });

    // Trigger animation after a slight delay
    setTimeout(() => {
        circles.forEach(circle => {
            // Find the percentage text associated with this circle
            const percentageText = circle.parentElement.querySelector('.percentage').textContent;
            const percentage = parseInt(percentageText);
            circle.style.strokeDasharray = `${percentage}, 100`;
        });
    }, 300);

    // Sidebar navigation active state
    const navItems = document.querySelectorAll('.sidebar-nav li');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Prevent default if it's just a hash link
            if(this.querySelector('a').getAttribute('href') === '#') {
                e.preventDefault();
            }
            
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Actions list active state
    const actionBtns = document.querySelectorAll('.action-btn');
    actionBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            if(this.getAttribute('href') === '#') {
                e.preventDefault();
            }
            
            actionBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
});
