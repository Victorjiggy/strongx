 // SLIDER
    new Swiper(".mySwiper", {
      slidesPerView: 3,
      spaceBetween: 20,
      loop: true,
      autoplay: {
        delay: 2500,
      },

      breakpoints: {
        320: {
          slidesPerView: 1,
        },

        768: {
          slidesPerView: 2,
        },

        1024: {
          slidesPerView: 3,
        },
      },
    });

    // COUNTER ANIMATION
    const counters = document.querySelectorAll(".counter");

    counters.forEach((counter) => {

      const updateCounter = () => {

        const target = +counter.getAttribute("data-target");

        const count = +counter.innerText;

        const increment = target / 100;

        if (count < target) {

          counter.innerText = Math.ceil(count + increment);

          setTimeout(updateCounter, 20);

        } else {

          counter.innerText = "+" + target + (target === 100 ? "K" : "");
        }
      };

      updateCounter();
    });




    new Swiper(".testimonialSwiper", {
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  loop: true,

  slidesPerView: 3,

  coverflowEffect: {
    rotate: 0,
    stretch: 0,
    depth: 200,
    modifier: 1,
    scale: 0.9,
    slideShadows: false,
  },

  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },

  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 3,
    },
  },
});

  const cards = document.querySelectorAll(".flip-card");

  let index = 0;

  function showCard(i) {
    cards.forEach((card, idx) => {
      card.classList.remove("active", "flipped");

      if (idx === i) {
        card.classList.add("active");
      }
    });
  }

  function flipActiveCard() {
    cards[index].classList.add("flipped");
  }

  function nextCard() {
    index = (index + 1) % cards.length;
    showCard(index);
  }

  showCard(0);

  setInterval(() => {
    flipActiveCard();

    setTimeout(() => {
      nextCard();
    }, 8000);
  }, 5000);



  
  function openModal() {
    document.getElementById("modal").classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("modal").classList.add("hidden");
  }


  const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");

  if (mobileMenu.classList.contains("hidden")) {
    menuBtn.innerHTML = "☰";
  } else {
    menuBtn.innerHTML = "✕";
  }
});

