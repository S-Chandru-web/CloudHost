// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.querySelector('.nav-menu');

mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
});

// Mobile Dropdown Toggle
const dropdowns = document.querySelectorAll('.dropdown');
dropdowns.forEach(dropdown => {
    dropdown.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            dropdown.classList.toggle('active');
        }
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        navMenu.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
    }
});

// FAQ Accordion
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(q => {
    q.addEventListener('click', () => {
        const isActive = q.classList.contains('active');
        faqQuestions.forEach(x => {
            x.classList.remove('active');
            x.nextElementSibling.classList.remove('active');
        });
        if (!isActive) {
            q.classList.add('active');
            q.nextElementSibling.classList.add('active');
        }
    });
});

// Login/Signup Modal
const accountBtn = document.getElementById('accountBtn');
const loginModal = document.getElementById('loginModal');
const closeBtn = document.getElementById('closeBtn');
const authForm = document.getElementById('authForm');
const toggleLink = document.getElementById('toggleLink');
const formTitle = document.getElementById('formTitle');
const formSubtitle = document.getElementById('formSubtitle');
const submitBtn = document.getElementById('submitBtn');
const verifyOtpBtn = document.getElementById('verifyOtpBtn');
const resendOtpBtn = document.getElementById('resendOtpBtn');
const toggleText = document.getElementById('toggleText');
const confirmPasswordGroup = document.getElementById('confirmPasswordGroup');
const otpGroup = document.getElementById('otpGroup');
const forgotLink = document.getElementById('forgotLink');

let isLoginMode = true;
let generatedOtp = '';
let userEmail = '';
let userPassword = '';

accountBtn.addEventListener('click', () => {
    loginModal.classList.add('active');
});

closeBtn.addEventListener('click', () => {
    loginModal.classList.remove('active');
    resetToLogin();
});

loginModal.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.classList.remove('active');
        resetToLogin();
    }
});

toggleLink.addEventListener('click', (e) => {
    e.preventDefault();
    isLoginMode = !isLoginMode;
    
    if (isLoginMode) {
        formTitle.textContent = 'Login';
        formSubtitle.textContent = 'Welcome back! Please login to your account.';
        submitBtn.textContent = 'Login';
        toggleText.textContent = "Don't have an account?";
        toggleLink.textContent = 'Sign Up';
        confirmPasswordGroup.style.display = 'none';
        forgotLink.style.display = 'block';
    } else {
        formTitle.textContent = 'Sign Up';
        formSubtitle.textContent = 'Create a new account to get started.';
        submitBtn.textContent = 'Create Account';
        toggleText.textContent = 'Already have an account?';
        toggleLink.textContent = 'Login';
        confirmPasswordGroup.style.display = 'block';
        forgotLink.style.display = 'none';
    }
});

forgotLink.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Password recovery link has been sent to your email!');
});

authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (isLoginMode) {
        if (email && password) {
            // Generate OTP for login
            userEmail = email;
            userPassword = password;
            generatedOtp = generateOTP();
            
            // Show OTP field
            document.getElementById('email').disabled = true;
            document.getElementById('password').disabled = true;
            submitBtn.style.display = 'none';
            verifyOtpBtn.style.display = 'block';
            resendOtpBtn.style.display = 'block';
            otpGroup.style.display = 'block';
            forgotLink.style.display = 'none';
            
            alert(`OTP sent to ${email}: ${generatedOtp}`);
        }
    } else {
        if (email && password && confirmPassword) {
            if (password === confirmPassword) {
                // Generate OTP for signup
                userEmail = email;
                userPassword = password;
                generatedOtp = generateOTP();
                
                // Show OTP field
                document.getElementById('email').disabled = true;
                document.getElementById('password').disabled = true;
                document.getElementById('confirmPassword').disabled = true;
                submitBtn.style.display = 'none';
                verifyOtpBtn.style.display = 'block';
                resendOtpBtn.style.display = 'block';
                otpGroup.style.display = 'block';
                
                alert(`OTP sent to ${email}: ${generatedOtp}`);
            } else {
                alert('Passwords do not match. Please try again.');
            }
        }
    }
});

// Verify OTP Button
verifyOtpBtn.addEventListener('click', () => {
    const enteredOtp = document.getElementById('otp').value;
    
    if (enteredOtp === generatedOtp) {
        if (isLoginMode) {
            alert('Login successful! Welcome back.');
        } else {
            alert('Account created successfully! Welcome to CloudHost.');
        }
        loginModal.classList.remove('active');
        resetForm();
    } else {
        alert('Invalid OTP. Please try again.');
    }
});

// Resend OTP Button
resendOtpBtn.addEventListener('click', () => {
    generatedOtp = generateOTP();
    document.getElementById('otp').value = '';
    alert(`New OTP sent to ${userEmail}: ${generatedOtp}`);
});

// Generate 6-digit OTP
function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

function resetToLogin() {
    isLoginMode = true;
    formTitle.textContent = 'Login';
    formSubtitle.textContent = 'Welcome back! Please login to your account.';
    submitBtn.textContent = 'Login';
    toggleText.textContent = "Don't have an account?";
    toggleLink.textContent = 'Sign Up';
    confirmPasswordGroup.style.display = 'none';
    forgotLink.style.display = 'block';
    resetForm();
}

function resetForm() {
    authForm.reset();
    document.getElementById('email').disabled = false;
    document.getElementById('password').disabled = false;
    document.getElementById('confirmPassword').disabled = false;
    submitBtn.style.display = 'block';
    verifyOtpBtn.style.display = 'none';
    resendOtpBtn.style.display = 'none';
    otpGroup.style.display = 'none';
    generatedOtp = '';
    userEmail = '';
    userPassword = '';
}
