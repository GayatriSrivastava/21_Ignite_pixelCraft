const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const forgotForm = document.getElementById("forgot-form");
const messageBox = document.getElementById("auth-message");

// Shared mobile navigation for the authentication pages.
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
        const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
        mainNav.classList.toggle("nav-open", isOpen);
        menuToggle.closest(".navbar").classList.toggle("nav-expanded", isOpen);
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
            mainNav.classList.remove("nav-open");
            menuToggle.closest(".navbar").classList.remove("nav-expanded");
        });
    });
}

// Each department gets a focused handoff summary before signing in.
const departmentDetails = {
    operations: {
        name: "Operations workspace",
        description: "Monitor fleet readiness, open blockers, and team handoffs.",
        highlights: ["Review fleet-wide departures and readiness at a glance.", "Acknowledge escalations and coordinate cross-team handoffs."],
        placeholder: "ops.lead@airline.com"
    },
    catering: {
        name: "Catering workspace",
        description: "Track galley service, uplift progress, and boarding handoffs.",
        highlights: ["Prioritize aircraft awaiting catering service.", "Post completion updates for cabin and operations teams."],
        placeholder: "catering.team@airline.com"
    },
    cleaning: {
        name: "Cabin cleaning workspace",
        description: "Manage cabin service checks and report cabin-ready status.",
        highlights: ["See aircraft awaiting cabin cleaning or inspection.", "Flag access delays and hand off cabin readiness."],
        placeholder: "cabin.team@airline.com"
    },
    maintenance: {
        name: "Maintenance workspace",
        description: "Follow technical tasks, report findings, and surface aircraft holds.",
        highlights: ["Review open technical items by aircraft and urgency.", "Record findings and authorized maintenance handoffs."],
        placeholder: "maintenance@airline.com"
    },
    refueling: {
        name: "Refueling workspace",
        description: "Coordinate fuel service status and planned departure handoffs.",
        highlights: ["Prioritize aircraft waiting for fuel service.", "Update service progress for ramp and operations teams."],
        placeholder: "fuel.team@airline.com"
    },
    ramp: {
        name: "Baggage & ramp workspace",
        description: "Coordinate loading, equipment, and aircraft turnaround milestones.",
        highlights: ["See loading and ramp tasks by gate and departure time.", "Share blockers affecting the next turnaround milestone."],
        placeholder: "ramp.team@airline.com"
    }
};

const roleInput = document.getElementById("login-role");
const departmentOptions = document.querySelectorAll(".department-option");

function selectDepartment(role) {
    const details = departmentDetails[role] || departmentDetails.operations;
    if (roleInput) roleInput.value = role in departmentDetails ? role : "operations";

    departmentOptions.forEach(function (option) {
        const isSelected = option.dataset.role === roleInput.value;
        option.classList.toggle("is-selected", isSelected);
        option.setAttribute("aria-pressed", String(isSelected));
    });

    const roleName = document.getElementById("selected-role-name");
    const roleDescription = document.getElementById("selected-role-description");
    const emailInput = document.getElementById("login-email");
    if (roleName) roleName.textContent = details.name;
    if (roleDescription) roleDescription.textContent = details.description;
    if (emailInput) emailInput.placeholder = details.placeholder;

    const highlights = document.getElementById("role-highlights");
    if (highlights) {
        highlights.replaceChildren(...details.highlights.map(function (text, index) {
            const item = document.createElement("div");
            item.className = "highlight-item";
            const number = document.createElement("span");
            number.className = "highlight-icon";
            number.textContent = "0" + (index + 1);
            const copy = document.createElement("span");
            copy.textContent = text;
            item.append(number, copy);
            return item;
        }));
    }
}

departmentOptions.forEach(function (option) {
    option.addEventListener("click", function () {
        selectDepartment(option.dataset.role);
    });
});

if (roleInput) {
    const requestedRole = new URLSearchParams(window.location.search).get("role");
    if (requestedRole && departmentDetails[requestedRole]) selectDepartment(requestedRole);
}


function showAuthFeedback(text, isSuccess) {

    messageBox.textContent = "";

    const notice = document.createElement("div");
    notice.textContent = text;

    if (isSuccess) {
        notice.classList.add("msg-success");
    } else {
        notice.classList.add("msg-warning");
    }

    messageBox.appendChild(notice);

}


if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const role = document.getElementById("login-role").value;
        const email = document.getElementById("login-email").value.trim();
        const password = document.getElementById("login-password").value.trim();

        if (email === "" || password.length < 4) {
            showAuthFeedback("Please enter a valid work email and password (4+ characters).", false);
            return;
        }

        showAuthFeedback("Verified! Opening " + role.toUpperCase() + " dashboard...", true);

        setTimeout(function () {
            window.location.href = "../dashboard/dashboard.html?role=" + role;
        }, 700);

    });

}


if (signupForm) {

    signupForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const fullName = document.getElementById("signup-name").value.trim();
        const role = document.getElementById("signup-role").value;
        const password = document.getElementById("signup-password").value.trim();

        if (fullName === "" || password.length < 6) {
            showAuthFeedback("Enter your full name and a password with at least 6 characters.", false);
            return;
        }

        showAuthFeedback("Account ready for " + fullName + ". Redirecting to role dashboard...", true);

        setTimeout(function () {
            window.location.href = "../dashboard/dashboard.html?role=" + role;
        }, 800);

    });

}


if (forgotForm) {

    forgotForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("reset-email").value.trim();
        const badge = document.getElementById("reset-badge").value.trim();

        if (email === "" || badge === "") {
            showAuthFeedback("Both work email and airport badge ID are required.", false);
            return;
        }

        showAuthFeedback("Recovery instructions dispatched to " + email + " for badge " + badge + ".", true);

    });

}
