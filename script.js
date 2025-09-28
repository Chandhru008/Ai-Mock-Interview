// Form switching functionality
function showLogin() {
    document.getElementById('loginForm').classList.add('active');
    document.getElementById('signupForm').classList.remove('active');
    document.querySelectorAll('.tab-btn')[0].classList.add('active');
    document.querySelectorAll('.tab-btn')[1].classList.remove('active');
}

function showSignup() {
    document.getElementById('signupForm').classList.add('active');
    document.getElementById('loginForm').classList.remove('active');
    document.querySelectorAll('.tab-btn')[1].classList.add('active');
    document.querySelectorAll('.tab-btn')[0].classList.remove('active');
}

// Form submission handlers
document.addEventListener('DOMContentLoaded', function() {
    // Login form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Simulate login process
            const submitBtn = this.querySelector('.btn-primary');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Logging in...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                // Redirect to voice selection page
                window.location.href = 'voice-selection.html';
            }, 1500);
        });
    }
    
    // Signup form submission
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Simulate signup process
            const submitBtn = this.querySelector('.btn-primary');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Creating Account...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                // Redirect to voice selection page
                window.location.href = 'voice-selection.html';
            }, 1500);
        });
    }
    
    // Voice selection functionality
    const voiceOptions = document.querySelectorAll('.voice-option');
    voiceOptions.forEach(option => {
        option.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove selected class from all options
            voiceOptions.forEach(opt => opt.classList.remove('selected'));
            
            // Add selected class to clicked option
            this.classList.add('selected');
            
            // Store selection and redirect after a short delay
            const voiceType = this.querySelector('h3').textContent.toLowerCase();
            localStorage.setItem('selectedVoice', voiceType);
            
            setTimeout(() => {
                window.location.href = 'resume-upload.html';
            }, 800);
        });
    });
    
    // File upload functionality
    const uploadArea = document.querySelector('.upload-area');
    const fileInput = document.querySelector('.file-input');
    const fileInfo = document.querySelector('.file-info');
    
    if (uploadArea && fileInput) {
        // Click to upload
        uploadArea.addEventListener('click', () => {
            fileInput.click();
        });
        
        // Drag and drop functionality
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });
        
        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });
        
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                handleFileUpload(files[0]);
            }
        });
        
        // File input change
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                handleFileUpload(e.target.files[0]);
            }
        });
        
        // Choose file button click
        const chooseFileBtn = uploadArea.querySelector('.btn-secondary');
        if (chooseFileBtn) {
            chooseFileBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                fileInput.click();
            });
        }
    }
    
    // Resume upload form submission
    const uploadForm = document.querySelector('#uploadForm');
    if (uploadForm) {
        uploadForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('.btn-primary');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Processing...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('Resume uploaded successfully! Your AI mock interview is ready to begin.');
                window.location.href = 'interview.html';
            }, 2000);
        });
    }
});

// File upload handler
function handleFileUpload(file) {
    const fileInfo = document.querySelector('.file-info');
    const fileName = document.querySelector('.file-name');
    const fileSize = document.querySelector('.file-size');
    
    if (fileInfo && fileName && fileSize) {
        fileName.textContent = file.name;
        fileSize.textContent = formatFileSize(file.size);
        fileInfo.classList.add('show');
    }
}

// Format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation to buttons
function addLoadingAnimation(button) {
    const originalText = button.textContent;
    button.textContent = 'Loading...';
    button.disabled = true;
    
    return function removeLoading() {
        button.textContent = originalText;
        button.disabled = false;
    };
}

// Form validation
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            input.style.borderColor = 'rgba(52, 152, 219, 0.2)';
        }
    });
    
    return isValid;
}

// Password confirmation validation
function validatePasswordConfirmation(password, confirmPassword) {
    return password === confirmPassword;
}

// Email validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Interview functionality
let currentQuestionIndex = 0;
let timeRemaining = 120; // 2 minutes per question
let timerInterval;
let isRecording = false;
let mediaRecorder;
let recordedChunks = [];

// Sample interview questions
const interviewQuestions = [
    "Tell me about yourself and your professional background.",
    "What are your greatest strengths and how do they apply to this role?",
    "Describe a challenging project you worked on and how you overcame obstacles.",
    "Where do you see yourself in 5 years?",
    "Why are you interested in this position and our company?",
    "Tell me about a time when you had to work with a difficult team member.",
    "How do you handle stress and tight deadlines?",
    "What is your greatest weakness and how are you working to improve it?",
    "Describe a situation where you had to learn something new quickly.",
    "Do you have any questions for us about the role or company?"
];

// Initialize interview page
function initializeInterview() {
    if (window.location.pathname.includes('interview.html')) {
        setupInterview();
        setupVoiceRecording();
        startTimer();
        updateQuestionDisplay();
        updateProgressBar();
    }
}

function setupInterview() {
    const selectedVoice = localStorage.getItem('selectedVoice') || 'male';
    updateVoiceIndicator(selectedVoice);
    
    // Set up event listeners
    document.getElementById('submitBtn').addEventListener('click', submitAnswer);
    document.getElementById('skipBtn').addEventListener('click', skipQuestion);
    document.getElementById('clearBtn').addEventListener('click', clearResponse);
    document.getElementById('voiceRecordBtn').addEventListener('click', openVoiceModal);
}

function updateVoiceIndicator(voice) {
    const aiIcon = document.getElementById('aiIcon');
    const voiceIndicator = document.getElementById('voiceIndicator');
    
    if (voice === 'female') {
        aiIcon.className = 'fas fa-female';
        voiceIndicator.style.background = '#e91e63';
    } else {
        aiIcon.className = 'fas fa-male';
        voiceIndicator.style.background = '#3498db';
    }
}

function updateQuestionDisplay() {
    const questionText = document.getElementById('questionText');
    const currentQuestion = document.getElementById('currentQuestion');
    const totalQuestions = document.getElementById('totalQuestions');
    
    questionText.textContent = interviewQuestions[currentQuestionIndex];
    currentQuestion.textContent = currentQuestionIndex + 1;
    totalQuestions.textContent = interviewQuestions.length;
}

function updateProgressBar() {
    const progressFill = document.getElementById('progressFill');
    const progress = ((currentQuestionIndex + 1) / interviewQuestions.length) * 100;
    progressFill.style.width = progress + '%';
}

function startTimer() {
    timeRemaining = 120; // Reset to 2 minutes
    updateTimerDisplay();
    
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            // Auto-submit when time runs out
            submitAnswer();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    const timerDisplay = document.getElementById('timer');
    timerDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    // Change color when time is running low
    if (timeRemaining <= 30) {
        timerDisplay.style.color = '#e74c3c';
    } else if (timeRemaining <= 60) {
        timerDisplay.style.color = '#f39c12';
    } else {
        timerDisplay.style.color = '#3498db';
    }
}

function submitAnswer() {
    const response = document.getElementById('responseTextarea').value.trim();
    
    if (!response) {
        alert('Please provide an answer before submitting.');
        return;
    }
    
    clearInterval(timerInterval);
    
    // Store the answer (in a real app, this would be sent to a server)
    const answers = JSON.parse(localStorage.getItem('interviewAnswers') || '[]');
    answers.push({
        question: interviewQuestions[currentQuestionIndex],
        answer: response,
        timeSpent: 120 - timeRemaining
    });
    localStorage.setItem('interviewAnswers', JSON.stringify(answers));
    
    // Move to next question or complete interview
    currentQuestionIndex++;
    
    if (currentQuestionIndex < interviewQuestions.length) {
        // Next question
        document.getElementById('responseTextarea').value = '';
        updateQuestionDisplay();
        updateProgressBar();
        startTimer();
    } else {
        // Interview complete
        completeInterview();
    }
}

function skipQuestion() {
    if (confirm('Are you sure you want to skip this question?')) {
        clearInterval(timerInterval);
        currentQuestionIndex++;
        
        if (currentQuestionIndex < interviewQuestions.length) {
            document.getElementById('responseTextarea').value = '';
            updateQuestionDisplay();
            updateProgressBar();
            startTimer();
        } else {
            completeInterview();
        }
    }
}

function clearResponse() {
    document.getElementById('responseTextarea').value = '';
}

function completeInterview() {
    // Redirect to results page or show completion message
    alert('Congratulations! You have completed the mock interview. Your responses have been saved.');
    // In a real app, you would redirect to a results page
    // window.location.href = 'results.html';
}

// Voice recording functionality
function setupVoiceRecording() {
    const voiceModal = document.getElementById('voiceModal');
    const closeModal = document.getElementById('closeModal');
    const startRecording = document.getElementById('startRecording');
    const stopRecording = document.getElementById('stopRecording');
    
    closeModal.addEventListener('click', closeVoiceModal);
    startRecording.addEventListener('click', startVoiceRecording);
    stopRecording.addEventListener('click', stopVoiceRecording);
    
    // Close modal when clicking outside
    voiceModal.addEventListener('click', (e) => {
        if (e.target === voiceModal) {
            closeVoiceModal();
        }
    });
}

function openVoiceModal() {
    document.getElementById('voiceModal').classList.add('show');
}

function closeVoiceModal() {
    document.getElementById('voiceModal').classList.remove('show');
    if (isRecording) {
        stopVoiceRecording();
    }
}

async function startVoiceRecording() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorder = new MediaRecorder(stream);
        recordedChunks = [];
        
        mediaRecorder.ondataavailable = (event) => {
            recordedChunks.push(event.data);
        };
        
        mediaRecorder.onstop = () => {
            const blob = new Blob(recordedChunks, { type: 'audio/wav' });
            // In a real app, you would send this to a speech-to-text service
            document.getElementById('recordingStatus').textContent = 'Recording saved! Processing...';
            
            setTimeout(() => {
                // Simulate speech-to-text conversion
                const mockTranscription = "This is a mock transcription of your voice recording. In a real application, this would be converted from speech to text using AI services.";
                document.getElementById('responseTextarea').value = mockTranscription;
                closeVoiceModal();
            }, 2000);
        };
        
        mediaRecorder.start();
        isRecording = true;
        
        document.getElementById('startRecording').style.display = 'none';
        document.getElementById('stopRecording').style.display = 'inline-block';
        document.getElementById('recordingStatus').textContent = 'Recording... Speak now!';
        
    } catch (error) {
        console.error('Error accessing microphone:', error);
        alert('Unable to access microphone. Please check your permissions.');
    }
}

function stopVoiceRecording() {
    if (mediaRecorder && isRecording) {
        mediaRecorder.stop();
        isRecording = false;
        
        document.getElementById('startRecording').style.display = 'inline-block';
        document.getElementById('stopRecording').style.display = 'none';
        document.getElementById('recordingStatus').textContent = 'Processing your recording...';
    }
}

// Initialize interview when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeInterview();
});
