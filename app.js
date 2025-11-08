// State management
let currentState = {
    page: 'home',
    currentCourse: null,
    currentLesson: null
};

// Initialize app when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadHomePage();
    initFloatingSloth();
    addSparkles();
});

// Load home page with courses
function loadHomePage() {
    const coursesGrid = document.getElementById('courses-grid');
    coursesGrid.innerHTML = '';

    coursesData.forEach((course, index) => {
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.style.animationDelay = `${index * 0.1}s`;
        courseCard.innerHTML = `
            <div class="course-icon">${course.icon}</div>
            <h3>${course.title}</h3>
            <p>${course.description}</p>
            <div class="course-meta">
                <span class="lesson-count">📚 ${course.lessons.length} bài học</span>
            </div>
        `;
        courseCard.onclick = () => openCourse(course.id);
        coursesGrid.appendChild(courseCard);
    });
}

// Open course detail page
function openCourse(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;

    currentState.currentCourse = course;
    currentState.page = 'course-detail';

    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    // Show course detail page
    document.getElementById('course-detail-page').classList.add('active');

    // Load course header
    const courseHeader = document.getElementById('course-header');
    courseHeader.innerHTML = `
        <div class="course-icon" style="font-size: 4em; margin-bottom: 20px;">${course.icon}</div>
        <h2>${course.title}</h2>
        <p style="font-size: 1.2em; color: #666; margin-top: 10px;">${course.description}</p>
        <div class="progress-bar">
            <div class="progress-fill" style="width: 0%"></div>
        </div>
    `;

    // Load lessons list
    const lessonsList = document.getElementById('lessons-list');
    lessonsList.innerHTML = '';

    course.lessons.forEach((lesson, index) => {
        const lessonCard = document.createElement('div');
        lessonCard.className = 'lesson-card';
        lessonCard.style.animationDelay = `${index * 0.1}s`;
        lessonCard.innerHTML = `
            <div class="lesson-number">${index + 1}</div>
            <div class="lesson-info">
                <h3>${lesson.title}</h3>
                <p>${lesson.description}</p>
            </div>
        `;
        lessonCard.onclick = () => openLesson(courseId, lesson.id);
        lessonsList.appendChild(lessonCard);
    });

    // Animate progress bar
    setTimeout(() => {
        const progressFill = courseHeader.querySelector('.progress-fill');
        progressFill.style.width = '30%';
    }, 500);

    // Update sloth message
    updateSlothMessage('Chọn một bài học nhé! 📖');
}

// Open lesson detail page
function openLesson(courseId, lessonId) {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;

    const lesson = course.lessons.find(l => l.id === lessonId);
    if (!lesson) return;

    currentState.currentLesson = lesson;
    currentState.page = 'lesson-detail';

    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    // Show lesson detail page
    document.getElementById('lesson-detail-page').classList.add('active');

    // Load lesson content
    const lessonContainer = document.getElementById('lesson-container');

    let lessonHTML = `
        <div class="lesson-title">
            <h2>${lesson.title}</h2>
            <p style="color: #666; font-size: 1.1em;">${lesson.description}</p>
        </div>
    `;

    lesson.sections.forEach((section, index) => {
        let sectionClass = 'section';
        if (section.type === 'theory') {
            sectionClass += ' section-theory';
        } else if (section.type === 'exercise') {
            sectionClass += ' section-exercise';
        } else if (section.type === 'test') {
            sectionClass += ' section-test';
        }

        lessonHTML += `
            <div class="${sectionClass}" style="animation-delay: ${index * 0.2}s">
                <h3>
                    <span class="section-icon">${section.icon}</span>
                    ${section.title}
                </h3>
                <div class="section-content">
                    ${section.content}
                </div>
            </div>
        `;
    });

    lessonContainer.innerHTML = lessonHTML;

    // Add click handlers to quiz options
    setTimeout(() => {
        const quizOptions = document.querySelectorAll('.quiz-option');
        quizOptions.forEach(option => {
            option.onclick = function() {
                // Remove previous selections in this exercise
                const parent = this.parentElement;
                parent.querySelectorAll('.quiz-option').forEach(opt => {
                    opt.style.background = '';
                    opt.style.borderColor = '';
                });

                // Highlight selected option
                if (this.textContent.includes('✅')) {
                    this.style.background = 'linear-gradient(135deg, #A8E6CF, #C8F7DC)';
                    this.style.borderColor = '#4CAF50';
                    showConfetti();
                    updateSlothMessage('Chính xác! Giỏi lắm! 🎉');
                } else {
                    this.style.background = 'linear-gradient(135deg, #FFB3B3, #FFD4D4)';
                    this.style.borderColor = '#FF6B6B';
                    updateSlothMessage('Thử lại xem! Bạn làm được! 💪');
                }
            };
        });
    }, 100);

    // Update sloth message
    updateSlothMessage('Chúc bạn học vui! 📚');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Go back to previous page
function goBack() {
    if (currentState.page === 'lesson-detail') {
        // Go back to course detail
        openCourse(currentState.currentCourse.id);
    } else if (currentState.page === 'course-detail') {
        // Go back to home
        currentState.page = 'home';
        currentState.currentCourse = null;

        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.getElementById('home-page').classList.add('active');

        updateSlothMessage('Chọn khóa học nhé! 🌟');
    }
}

// Floating sloth interactions
function initFloatingSloth() {
    const sloth = document.getElementById('floating-sloth');
    const messages = [
        'Học vui vẻ nhé! 😊',
        'Bạn làm tốt lắm! 👏',
        'Cố lên! 💪',
        'Tuyệt vời! 🌟',
        'Bạn thông minh quá! 🧠'
    ];

    sloth.addEventListener('click', () => {
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        updateSlothMessage(randomMessage);

        // Add bounce animation
        sloth.style.animation = 'none';
        setTimeout(() => {
            sloth.style.animation = 'float 3s ease-in-out infinite';
        }, 10);
    });
}

// Update sloth speech bubble
function updateSlothMessage(message) {
    const bubble = document.getElementById('speech-bubble');
    bubble.textContent = message;
    bubble.style.opacity = '1';
    bubble.style.transform = 'scale(1)';

    setTimeout(() => {
        bubble.style.opacity = '0';
        bubble.style.transform = 'scale(0)';
    }, 3000);
}

// Add confetti effect
function showConfetti() {
    const colors = ['#FF6B9D', '#FFA06B', '#A8E6CF', '#FFD93D', '#B2EBF2'];

    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.opacity = '1';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';

        document.body.appendChild(confetti);

        const fall = confetti.animate([
            {
                transform: `translateY(0) rotate(0deg)`,
                opacity: 1
            },
            {
                transform: `translateY(${window.innerHeight + 10}px) rotate(${Math.random() * 360}deg)`,
                opacity: 0
            }
        ], {
            duration: 2000 + Math.random() * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });

        fall.onfinish = () => confetti.remove();
    }
}

// Add sparkles effect around the page
function addSparkles() {
    const sparkleContainer = document.createElement('div');
    sparkleContainer.style.position = 'fixed';
    sparkleContainer.style.top = '0';
    sparkleContainer.style.left = '0';
    sparkleContainer.style.width = '100%';
    sparkleContainer.style.height = '100%';
    sparkleContainer.style.pointerEvents = 'none';
    sparkleContainer.style.zIndex = '1';
    document.body.appendChild(sparkleContainer);

    setInterval(() => {
        if (Math.random() > 0.7) {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.position = 'absolute';
            sparkle.style.left = Math.random() * window.innerWidth + 'px';
            sparkle.style.top = Math.random() * window.innerHeight + 'px';
            sparkle.style.fontSize = (10 + Math.random() * 20) + 'px';
            sparkle.style.opacity = '0';
            sparkle.style.pointerEvents = 'none';

            sparkleContainer.appendChild(sparkle);

            const animation = sparkle.animate([
                { opacity: 0, transform: 'scale(0) rotate(0deg)' },
                { opacity: 1, transform: 'scale(1) rotate(180deg)' },
                { opacity: 0, transform: 'scale(0) rotate(360deg)' }
            ], {
                duration: 2000,
                easing: 'ease-in-out'
            });

            animation.onfinish = () => sparkle.remove();
        }
    }, 1000);
}

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && currentState.page !== 'home') {
        goBack();
    }
});

// Add sound effects (optional - commented out by default)
/*
function playSound(type) {
    // You can add sound effects here
    // const audio = new Audio(`sounds/${type}.mp3`);
    // audio.play();
}
*/
