(() => {
    const button = document.getElementById("mobileMenuButton");
    const mobile = document.getElementById("mobileMenu");
    const groups = document.querySelectorAll(".ss-wide > div");
    function toggle(open) {
        mobile.classList.toggle("open", open);
        button.setAttribute("aria-expanded", String(open));
        button.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    }
    button.addEventListener("click", () => toggle(!mobile.classList.contains("open")));
    document.addEventListener("click", e => {
        if (!button.contains(e.target)) toggle(false);
    });
    document.addEventListener("focusin", e => {
        if (!e.target.closest(".ss-navbar")) toggle(false);
    });
    window.matchMedia("(min-width:1100px)").addEventListener?.("change", () => toggle(false));
    document.addEventListener("keydown", e => {
        if (e.key !== "Escape") return;
        if (mobile.classList.contains("open")) {
            toggle(false);
            button.focus();
        }
        groups.forEach(group => {
            if (group.contains(document.activeElement)) group.querySelector("a").focus();
            group.classList.add("dismissed");
        });
    });
    groups.forEach(group => {
        for (const event of ["focusin","pointerenter"]) {
            group.addEventListener(event, () => group.classList.remove("dismissed"));
        }
        group.addEventListener("click", () => group.classList.add("dismissed"));
    });

    document.querySelectorAll("[data-copy-address]").forEach(copy => {
        const address = copy.previousElementSibling;
        const status = copy.nextElementSibling;
        let reset;
        copy.hidden = false;
        copy.addEventListener("click", async () => {
            clearTimeout(reset);
            try {
                await navigator.clipboard.writeText(address.textContent.trim());
                status.textContent = "주소를 복사했습니다.";
            } catch {
                const range = document.createRange();
                range.selectNodeContents(address);
                const selection = window.getSelection();
                selection.removeAllRanges();
                selection.addRange(range);
                status.textContent = "선택된 주소를 복사해 주세요.";
            }
            reset = setTimeout(() => { status.textContent = ""; }, 3200);
        });
    });
})();

/* A result can point directly to a collapsed column or a frequent question. */
(() => {
    function reveal() {
        const target = document.getElementById(location.hash.slice(1));
        if (target?.tagName !== 'DETAILS' || target.open) return;
        target.open = true;
        target.scrollIntoView({block:'start', behavior:'instant'});
    }
    window.addEventListener('hashchange', reveal);
    reveal();
})();
