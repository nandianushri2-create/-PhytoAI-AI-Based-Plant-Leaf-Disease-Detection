/* =====================================================
   PHYTOAI — INTRO ANIMATION
   Bug flies in -> eats the leaf -> AI scans the damage
   -> logo reveal -> iris transition -> login.html
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const stage = document.getElementById("introStage");
    const brand = document.getElementById("introBrand");
    const bug = document.getElementById("introBug");
    const leaf = document.getElementById("introLeaf");
    const crumbsLayer = document.getElementById("introCrumbs");
    const scanSweep = document.getElementById("scanSweep");
    const status = document.getElementById("introStatus");
    const progressBar = document.getElementById("introProgressBar");
    const skipBtn = document.getElementById("introSkip");
    const dustLayer = document.getElementById("dustLayer");
    const transitionEl = document.getElementById("introTransition");
    const bites = leaf.querySelectorAll(".bite");

    const timers = [];
    let redirected = false;

    /* ---------- Floating dust particles ---------- */

    function spawnDust() {

        const count = 16;

        for (let i = 0; i < count; i++) {

            const dot = document.createElement("span");
            dot.className = "dust";

            const size = 2 + Math.random() * 3;
            dot.style.width = size + "px";
            dot.style.height = size + "px";
            dot.style.left = Math.random() * 100 + "%";
            dot.style.top = 40 + Math.random() * 55 + "%";

            const floatDuration = 6 + Math.random() * 6;
            const twinkleDuration = 3 + Math.random() * 3;

            dot.style.animationDuration = `${floatDuration}s, ${twinkleDuration}s`;
            dot.style.animationDelay = `${Math.random() * 4}s, ${Math.random() * 3}s`;

            dustLayer.appendChild(dot);

        }

    }

    spawnDust();

    /* ---------- Navigation ---------- */

    function goToLogin() {

        if (redirected) return;
        redirected = true;

        timers.forEach(clearTimeout);

        // center the iris on the brand logo for a nice narrative close
        const rect = brand.querySelector(".brand-icon").getBoundingClientRect();
        const cx = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
        const cy = ((rect.top + rect.height / 2) / window.innerHeight) * 100;

        transitionEl.style.setProperty("--cx", cx + "%");
        transitionEl.style.setProperty("--cy", cy + "%");
        transitionEl.classList.add("closing");

        setTimeout(() => {
            window.location.href = "login.html";
        }, 780);

    }

    skipBtn.addEventListener("click", goToLogin);

    /* Fallback: never trap the user here */
    const safetyTimer = setTimeout(goToLogin, 11000);
    timers.push(safetyTimer);

    /* Progress bar fills across the whole intro */
    requestAnimationFrame(() => {
        progressBar.style.transition = "width 5.6s linear";
        progressBar.style.width = "100%";
    });

    function spawnCrumbs() {

        for (let i = 0; i < 4; i++) {

            const crumb = document.createElement("span");
            crumb.className = "crumb";
            crumb.style.left = (44 + Math.random() * 22) + "%";
            crumb.style.top = (38 + Math.random() * 22) + "%";
            crumb.style.animationDelay = (Math.random() * 0.15) + "s";

            crumbsLayer.appendChild(crumb);

            setTimeout(() => crumb.remove(), 1100);

        }

    }

    /* ---------- Timeline ---------- */

    // Bug lands (~1.7s in) — little settle bounce, then starts chewing
    timers.push(setTimeout(() => {
        bug.classList.add("landed");
        status.textContent = "A hungry visitor has landed...";
    }, 1650));

    timers.push(setTimeout(() => {
        bug.classList.remove("landed");
        bug.classList.add("chewing");
        status.textContent = "Uh oh — it's eating the leaf!";
    }, 2150));

    timers.push(setTimeout(() => {
        leaf.classList.add("nibble-1");
        bites[0]?.classList.add("show");
        spawnCrumbs();
    }, 2500));

    timers.push(setTimeout(() => {
        leaf.classList.add("nibble-2");
        bites[1]?.classList.add("show");
        spawnCrumbs();
    }, 3050));

    timers.push(setTimeout(() => {
        leaf.classList.add("nibble-3");
        bites[2]?.classList.add("show");
        spawnCrumbs();
        status.textContent = "Almost gone...";
    }, 3600));

    timers.push(setTimeout(() => {
        leaf.classList.add("eaten");
        bug.classList.remove("chewing");
        bug.classList.add("idle");
        status.textContent = "Let's see what's left to analyze...";
    }, 4150));

    // Brand tie-in: sweep the AI scan line over the damage
    timers.push(setTimeout(() => {
        scanSweep.classList.add("active");
        status.textContent = "Scanning leaf damage...";
    }, 4500));

    timers.push(setTimeout(() => {
        brand.classList.add("reveal");
        status.textContent = "Welcome to PhytoAI";
    }, 5350));

    timers.push(setTimeout(() => {
        stage.classList.add("fade-out");
    }, 5750));

    timers.push(setTimeout(goToLogin, 6150));

});