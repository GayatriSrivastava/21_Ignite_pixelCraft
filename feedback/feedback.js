const defaultReviews = [
    {
        name: "Capt. Meera Nair",
        role: "Operations Supervisor",
        rating: 5,
        comment: "Bottleneck Radar removed the radio guesswork. We immediately see when catering or maintenance is blocking boarding across all four gates."
    },
    {
        name: "Arjun Patel",
        role: "Refueling Supervisor",
        rating: 5,
        comment: "Cross-team dependency alerts tell my crew when maintenance clears a panel, so we spend less time waiting on the apron."
    },
    {
        name: "Neha Joshi",
        role: "Cabin Cleaning Coordinator",
        rating: 4,
        comment: "The priority breakdown makes coordination transparent for every team without cluttering our shift view."
    }
];

const reviewStorageKey = "aerosync-crew-reviews-v1";
const reviewForm = document.getElementById("review-form");
const reviewsListEl = document.getElementById("reviews-list");
const reviewStatus = document.getElementById("review-status");
const ratingSelect = document.getElementById("rev-rating");

if (ratingSelect) {
    Array.from(ratingSelect.options).forEach(function (option) {
        const match = option.value.match(/\((\d)\/5\)/);
        if (!match) return;
        option.value = match[1];
        option.textContent = match[1] + " stars (" + match[1] + "/5)";
    });
}

function loadReviews() {
    try {
        const saved = JSON.parse(localStorage.getItem(reviewStorageKey));
        if (Array.isArray(saved)) return saved;
    } catch (error) {
        // Keep the example reviews available if this browser blocks local storage.
    }
    return defaultReviews.slice();
}

let reviews = loadReviews();

function renderReviews() {
    reviewsListEl.replaceChildren();

    if (reviews.length === 0) {
        const empty = document.createElement("p");
        empty.className = "review-text";
        empty.textContent = "No reviews yet. Share the first crew review.";
        reviewsListEl.appendChild(empty);
        return;
    }

    reviews.forEach(function (review) {
        const card = document.createElement("article");
        card.className = "review-card";
        const top = document.createElement("div");
        top.className = "review-top";
        const author = document.createElement("div");
        const name = document.createElement("strong");
        name.textContent = review.name;
        const role = document.createElement("span");
        role.className = "review-role";
        role.textContent = review.role;
        author.append(name, role);

        const stars = document.createElement("span");
        stars.className = "review-stars";
        const rating = Math.max(1, Math.min(5, Number(review.rating) || 5));
        stars.textContent = "★".repeat(rating) + "☆".repeat(5 - rating) + " (" + rating + "/5)";
        stars.setAttribute("aria-label", rating + " out of 5 stars");
        top.append(author, stars);

        const comment = document.createElement("p");
        comment.className = "review-text";
        comment.textContent = review.comment;
        card.append(top, comment);
        reviewsListEl.appendChild(card);
    });
}

if (reviewForm && reviewsListEl) {
    reviewForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!reviewForm.reportValidity()) return;

        const newReview = {
            name: document.getElementById("rev-name").value.trim(),
            role: document.getElementById("rev-role").value,
            rating: Number(ratingSelect.value) || 5,
            comment: document.getElementById("rev-comment").value.trim(),
            submittedAt: new Date().toISOString()
        };

        if (!newReview.name || !newReview.comment) return;
        reviews.unshift(newReview);
        renderReviews();

        let saved = false;
        try {
            localStorage.setItem(reviewStorageKey, JSON.stringify(reviews));
            saved = true;
        } catch (error) {
            // The review remains visible for this visit when storage is unavailable.
        }

        reviewForm.reset();
        if (reviewStatus) {
            reviewStatus.textContent = saved
                ? "Your review was added and saved on this device."
                : "Your review was added for this visit, but this browser could not save it.";
            reviewStatus.className = "status-area success-banner";
        }
    });

    renderReviews();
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
