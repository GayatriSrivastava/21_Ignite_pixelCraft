const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");

if (contactForm && contactStatus) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!contactForm.reportValidity()) return;

        const name = document.getElementById("contact-name").value.trim();
        const email = document.getElementById("contact-email").value.trim();
        const airport = document.getElementById("contact-airport").value.trim().toUpperCase();
        const department = document.getElementById("contact-department").value;
        const message = document.getElementById("contact-message").value.trim();
        const subject = "AeroSync " + department + " inquiry - " + airport;
        const body = [
            "Name: " + name,
            "Work email: " + email,
            "Airport / station: " + airport,
            "Department: " + department,
            "",
            message
        ].join("\n");

        contactStatus.replaceChildren();
        const notice = document.createElement("div");
        notice.className = "success-banner";
        const explanation = document.createElement("p");
        explanation.textContent = "Your inquiry is ready as an email draft. AeroSync has not sent it; review it and press Send in your email app.";
        const emailLink = document.createElement("a");
        emailLink.href = "mailto:support@aerosync.aero?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        emailLink.textContent = "Open email draft to support@aerosync.aero";
        emailLink.className = "contact-email-action";
        notice.append(explanation, emailLink);
        contactStatus.appendChild(notice);
    });
}
(function () {
    const toggle = document.querySelector(".drawer-toggle");
    const drawer = document.getElementById("site-drawer");
    const backdrop = document.querySelector(".drawer-backdrop");
    if (!toggle || !drawer || !backdrop) return;

    const mobileView = window.matchMedia("(max-width: 760px)");

    function setOpen(open, returnFocus) {
        if (!mobileView.matches) open = false;
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
        drawer.setAttribute("aria-hidden", String(mobileView.matches && !open));
        drawer.inert = mobileView.matches && !open;
        drawer.classList.toggle("drawer-open", open);
        backdrop.classList.toggle("drawer-visible", mobileView.matches && open);
        backdrop.tabIndex = mobileView.matches && open ? 0 : -1;
        document.body.classList.toggle("drawer-active", mobileView.matches && open);
        if (!open && returnFocus && mobileView.matches) toggle.focus();
    }

    toggle.addEventListener("click", function () {
        setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    backdrop.addEventListener("click", function () { setOpen(false, true); });
    drawer.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            if (mobileView.matches) setOpen(false, false);
        });
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") setOpen(false, true);
    });
    mobileView.addEventListener("change", function () { setOpen(false, false); });
    setOpen(false, false);
})();
