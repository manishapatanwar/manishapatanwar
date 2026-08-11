/* =========================================
   MANISHA PATANWAR
   WEBSITE JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const header =
        document.getElementById("siteHeader");

    const mobileButton =
        document.getElementById("mobileMenuButton");

    const mainNav =
        document.getElementById("mainNav");

    const dropdowns =
        document.querySelectorAll(".nav-dropdown");

    const navLinks =
        document.querySelectorAll(".main-nav a");

    const currentYear =
        document.getElementById("currentYear");


    /* =========================================
       CURRENT YEAR
    ========================================= */

    if (currentYear) {
        currentYear.textContent =
            new Date().getFullYear();
    }


    /* =========================================
       HEADER SCROLL EFFECT
    ========================================= */

    function handleHeader() {

        if (window.scrollY > 30) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    window.addEventListener(
        "scroll",
        handleHeader
    );

    handleHeader();


    /* =========================================
       MOBILE MENU
    ========================================= */

    if (mobileButton) {

        mobileButton.addEventListener(
            "click",
            () => {

                mobileButton.classList.toggle(
                    "active"
                );

                mainNav.classList.toggle(
                    "active"
                );

            }
        );

    }


    /* =========================================
       MOBILE DROPDOWNS
    ========================================= */

    dropdowns.forEach(dropdown => {

        const button =
            dropdown.querySelector(
                ".dropdown-toggle"
            );

        if (!button) return;

        button.addEventListener(
            "click",
            event => {

                if (window.innerWidth <= 900) {

                    event.preventDefault();

                    dropdown.classList.toggle(
                        "open"
                    );

                }

            }
        );

    });


    /* =========================================
       CLOSE MOBILE MENU
       AFTER CLICKING A LINK
    ========================================= */

    navLinks.forEach(link => {

        link.addEventListener(
            "click",
            () => {

                if (window.innerWidth <= 900) {

                    mainNav.classList.remove(
                        "active"
                    );

                    mobileButton.classList.remove(
                        "active"
                    );

                    dropdowns.forEach(dropdown => {

                        dropdown.classList.remove(
                            "open"
                        );

                    });

                }

            }
        );

    });


    /* =========================================
       CLOSE MENU WHEN CLICKING OUTSIDE
    ========================================= */

    document.addEventListener(
        "click",
        event => {

            if (
                window.innerWidth <= 900 &&
                mainNav.classList.contains("active") &&
                !mainNav.contains(event.target) &&
                !mobileButton.contains(event.target)
            ) {

                mainNav.classList.remove(
                    "active"
                );

                mobileButton.classList.remove(
                    "active"
                );

            }

        }
    );


    /* =========================================
       SCROLL REVEAL
    ========================================= */

    const revealElements =
        document.querySelectorAll(".reveal");

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach(element => {

        observer.observe(element);

    });


    /* =========================================
       SMOOTH ANCHOR SCROLL
    ========================================= */

    document.querySelectorAll(
        'a[href^="#"]'
    ).forEach(link => {

        link.addEventListener(
            "click",
            event => {

                const targetId =
                    link.getAttribute("href");

                if (
                    !targetId ||
                    targetId === "#"
                ) {
                    return;
                }

                const target =
                    document.querySelector(
                        targetId
                    );

                if (!target) return;

                event.preventDefault();

                const headerHeight =
                    header.offsetHeight;

                const targetPosition =
                    target.getBoundingClientRect().top +
                    window.scrollY -
                    headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth"
                });

            }
        );

    });


    /* =========================================
       ESCAPE KEY
    ========================================= */

    document.addEventListener(
        "keydown",
        event => {

            if (event.key === "Escape") {

                mainNav.classList.remove(
                    "active"
                );

                mobileButton.classList.remove(
                    "active"
                );

                dropdowns.forEach(dropdown => {

                    dropdown.classList.remove(
                        "open"
                    );

                });

            }

        }
    );

});