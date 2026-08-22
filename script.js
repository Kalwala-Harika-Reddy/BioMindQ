async function analyzeQuestion() {

    const input = document.getElementById("questionInput");
    const result = document.getElementById("demoResult");

    const question = input.value.trim();

    if (question === "") {
        alert("Please enter a biomedical research question.");
        return;
    }

    // Show loading message
    result.innerHTML = `
        <div class="demo-result-header">
            <span>🧬 BioMindQ Analysis</span>
            <span class="status">Analyzing...</span>
        </div>

        <p>
            BioMindQ is researching your question...
        </p>
    `;

    try {

        const response = await fetch("http://127.0.0.1:5000/ask", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                question: question
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong.");
        }

        result.innerHTML = `
            <div class="demo-result-header">
                <span>🧬 BioMindQ Analysis</span>
                <span class="status">Analysis Complete</span>
            </div>

            <div class="ai-answer">
                ${formatAnswer(data.answer)}
            </div>
        `;

    } catch (error) {

        console.error(error);

        result.innerHTML = `
            <div class="demo-result-header">
                <span>🧬 BioMindQ Analysis</span>
                <span class="status">Error</span>
            </div>

            <p>
                Unable to connect to BioMindQ AI.
            </p>

            <small>
                Make sure the Python server is running.
            </small>
        `;
    }
}


function formatAnswer(text) {

    return text
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/\n\n/g, "<br><br>")
        .replace(/\n/g, "<br>");
}
// ================================
// AUTHENTICATION UI
// ================================

const authModal = document.getElementById("authModal");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");


// Open authentication popup
function openAuth(type) {

    authModal.style.display = "flex";

    if (type === "signup") {
        showSignup();
    } else {
        showLogin();
    }
}


// Close authentication popup
function closeAuth() {
    authModal.style.display = "none";
}


// Show Sign In
function showLogin() {
    loginForm.style.display = "block";
    signupForm.style.display = "none";
}


// Show Sign Up
function showSignup() {
    loginForm.style.display = "none";
    signupForm.style.display = "block";
}


// Close popup when clicking outside the box
authModal.addEventListener("click", function(event) {

    if (event.target === authModal) {
        closeAuth();
    }

});


// ================================
// SIGN UP
// ================================

function signupUser() {

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword =
        document.getElementById("signupConfirmPassword").value;

    if (!name || !email || !password || !confirmPassword) {
        alert("Please fill in all fields.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    if (password.length < 6) {
        alert("Password must contain at least 6 characters.");
        return;
    }

    alert("Account created successfully!");

    showLogin();
}


// ================================
// SIGN IN
// ================================

function loginUser() {

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (!email || !password) {
        alert("Please enter your email and password.");
        return;
    }

    alert("Sign in successful!");

    closeAuth();
}