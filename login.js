/* =====================================================
   PhytoAI LOGIN JAVASCRIPT
===================================================== */


/* =====================================================
   ELEMENTS
===================================================== */

const loginForm =
    document.getElementById("loginForm");

const emailInput =
    document.getElementById("email");

const passwordInput =
    document.getElementById("password");

const showPassword =
    document.getElementById("showPassword");

const loginButton =
    document.getElementById("loginButton");

const forgotPassword =
    document.getElementById("forgotPassword");

const googleLogin =
    document.getElementById("googleLogin");

const signupLink =
    document.getElementById("signupLink");

const toast =
    document.getElementById("toast");

const toastMessage =
    document.getElementById("toastMessage");



/* =====================================================
   SHOW / HIDE PASSWORD
===================================================== */

if (showPassword) {

    showPassword.addEventListener(
        "click",
        () => {

            if (
                passwordInput.type === "password"
            ) {

                passwordInput.type =
                    "text";

                showPassword.innerHTML =
                    `<i class="fa-regular fa-eye-slash"></i>`;

            } else {

                passwordInput.type =
                    "password";

                showPassword.innerHTML =
                    `<i class="fa-regular fa-eye"></i>`;

            }

        }
    );

}



/* =====================================================
   LOGIN
===================================================== */

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            clearErrors();


            const email =
                emailInput.value.trim();

            const password =
                passwordInput.value.trim();


            let valid = true;



            /* EMAIL VALIDATION */

            if (!email) {

                showError(
                    "emailError",
                    "Please enter your email."
                );

                valid = false;

            } else if (!isValidEmail(email)) {

                showError(
                    "emailError",
                    "Please enter a valid email."
                );

                valid = false;

            }



            /* PASSWORD VALIDATION */

            if (!password) {

                showError(
                    "passwordError",
                    "Please enter your password."
                );

                valid = false;

            } else if (password.length < 6) {

                showError(
                    "passwordError",
                    "Password must contain at least 6 characters."
                );

                valid = false;

            }



            if (!valid) {
                return;
            }



            /* LOADING */

            loginButton.classList.add(
                "loading"
            );


            loginButton.innerHTML = `

                <i class="fa-solid fa-spinner fa-spin"></i>

                Checking...

            `;



            /*
               DEMO LOGIN DELAY
            */

            setTimeout(() => {

                loginUser(
                    email
                );

            }, 1500);

        }
    );

}



/* =====================================================
   DEMO LOGIN
===================================================== */

function loginUser(email) {

    /*
       Save user information locally.

       This is ONLY for frontend demo.

       Later replace this with your backend
       authentication system.
    */

    localStorage.setItem(
        "PhytoAIUser",
        JSON.stringify({
            email: email,
            loggedIn: true,
            loginTime:
                new Date().toISOString()
        })
    );


    showToast(
        "Login successful! Welcome to PhytoAI 🌿"
    );


    loginButton.innerHTML = `

        <i class="fa-solid fa-circle-check"></i>

        Login Successful

    `;


    /*
       Redirect to main website
       after a short delay.
    */

    setTimeout(() => {

        window.location.href =
            "index.html";

    }, 1200);

}



/* =====================================================
   EMAIL VALIDATION
===================================================== */

function isValidEmail(email) {

    const pattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);

}



/* =====================================================
   SHOW ERROR
===================================================== */

function showError(
    elementId,
    message
) {

    const element =
        document.getElementById(
            elementId
        );


    if (element) {

        element.textContent =
            message;

    }

}



/* =====================================================
   CLEAR ERRORS
===================================================== */

function clearErrors() {

    const errors =
        document.querySelectorAll(
            ".error"
        );


    errors.forEach(error => {

        error.textContent = "";

    });

}



/* =====================================================
   FORGOT PASSWORD
===================================================== */

if (forgotPassword) {

    forgotPassword.addEventListener(
        "click",
        event => {

            event.preventDefault();


            showToast(
                "Password reset feature will be connected later."
            );

        }
    );

}



/* =====================================================
   GOOGLE LOGIN
===================================================== */

if (googleLogin) {

    googleLogin.addEventListener(
        "click",
        () => {

            showToast(
                "Google login will be connected later."
            );

        }
    );

}



/* =====================================================
   CREATE ACCOUNT
===================================================== */

if (signupLink) {

    signupLink.addEventListener(
        "click",
        event => {

            event.preventDefault();


            showToast(
                "Registration page coming soon."
            );

        }
    );

}



/* =====================================================
   TOAST
===================================================== */

function showToast(message) {

    if (!toast || !toastMessage) {
        return;
    }


    toastMessage.textContent =
        message;


    toast.classList.add(
        "show"
    );


    setTimeout(() => {

        toast.classList.remove(
            "show"
        );

    }, 3500);

}



/* =====================================================
   AUTO FOCUS
===================================================== */

if (emailInput) {

    emailInput.focus();

}



/* =====================================================
   CONSOLE
===================================================== */

console.log(
    "%c🌿 PhytoAI Login",
    "font-size:18px;font-weight:bold;"
);

console.log(
    "Frontend demo authentication is active."
);