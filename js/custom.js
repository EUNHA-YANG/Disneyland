// visual
$(document).ready(function () {
  let currentSlide = 0;
  const slides = $("#visual .slide");
  const totalSlides = slides.length;
  let autoSlideInterval;

  function goToSlide(index) {
    slides.eq(currentSlide).removeClass("active");

    currentSlide = (index + totalSlides) % totalSlides;

    slides.eq(currentSlide).addClass("active");
  }

  function startAutoSlide() {
    autoSlideInterval = setInterval(function () {
      goToSlide(currentSlide + 1);
    }, 4000);
  }

  // 자동 슬라이드 중지
  function stopAutoSlide() {
    clearInterval(autoSlideInterval);
  }

  // 이전 버튼
  $(".slider-prev").on("click", function () {
    stopAutoSlide();
    goToSlide(currentSlide - 1);
    startAutoSlide();
  });

  // 다음 버튼
  $(".slider-next").on("click", function () {
    stopAutoSlide();
    goToSlide(currentSlide + 1);
    startAutoSlide();
  });

  // 마우스 호버 시 자동 슬라이드 일시정지
  $("#visual").on("mouseenter", function () {
    stopAutoSlide();
  });

  $("#visual").on("mouseleave", function () {
    startAutoSlide();
  });

  // 초기화
  slides.eq(0).addClass("active");
  startAutoSlide();
});

// con02
let currentIndex02 = 0;
const $box = $(".con02 .box");
const $items = $(".con02 .box li");
const totalItems02 = $items.length;
let itemsToShow = 3; // 기본값
const gap = 20;

// 슬라이더 초기 설정
function setupSlider() {
  const containerWidth = $box.parent().width();

  // 화면 크기에 따라 보여줄 개수 결정
  if (window.innerWidth <= 768) {
    itemsToShow = 1; // 모바일: 1개
  } else if (window.innerWidth <= 1200) {
    itemsToShow = 2; // 태블릿: 2개
  } else {
    itemsToShow = 3; // PC: 3개
  }

  const totalGap = gap * (itemsToShow - 1);
  const itemWidth = (containerWidth - totalGap) / itemsToShow;

  $items.css({
    "min-width": itemWidth + "px",
    width: itemWidth + "px",
    flex: "0 0 " + itemWidth + "px",
  });
}

function updateSlider02() {
  const itemWidth = $items.first().outerWidth();
  const translateX = -(currentIndex02 * (itemWidth + gap));

  $box.css("transform", `translateX(${translateX}px)`);
}

// 왼쪽 버튼
$(".con02 .arr a:first-child").on("click", function (e) {
  e.preventDefault();
  if (currentIndex02 > 0) {
    currentIndex02--;
  } else {
    currentIndex02 = totalItems02 - itemsToShow;
  }
  updateSlider02();
});

// 오른쪽 버튼
$(".con02 .arr a:last-child").on("click", function (e) {
  e.preventDefault();
  if (currentIndex02 < totalItems02 - itemsToShow) {
    currentIndex02++;
  } else {
    currentIndex02 = 0;
  }
  updateSlider02();
});

// 초기화 및 리사이즈 대응
$(document).ready(function () {
  setupSlider();
  updateSlider02();
});

$(window).on("resize", function () {
  currentIndex02 = 0; // 리사이즈 시 처음으로
  setupSlider();
  updateSlider02();
});

// con03

// con03 - 모바일/데스크탑 분기 처리
$(document).ready(function () {
  const isMobile = window.innerWidth <= 768;

  if (!isMobile) {
    // 데스크탑/태블릿만 캔버스 효과 적용
    const canvas = document.getElementById("starCanvas");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = document.querySelector(".con03").offsetHeight;

    const stars = [];
    const starCount = 150;

    class Star {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.radius = Math.random() * 2;
        this.opacity = Math.random();
        this.twinkleSpeed = Math.random() * 0.02 + 0.01;
        this.twinkleDirection = Math.random() > 0.5 ? 1 : -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = "white";
        ctx.fill();
      }

      update() {
        this.opacity += this.twinkleSpeed * this.twinkleDirection;
        if (this.opacity >= 1 || this.opacity <= 0.2) {
          this.twinkleDirection *= -1;
        }
      }
    }

    for (let i = 0; i < starCount; i++) {
      stars.push(new Star());
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((star) => {
        star.update();
        star.draw();
      });
      requestAnimationFrame(animate);
    }

    animate();

    // 유성 효과
    function createShootingStar() {
      const shootingStar = $('<div class="shooting-star"></div>');
      shootingStar.css({
        top: Math.random() * 50 + "%",
        left: Math.random() * 50 + 50 + "%",
      });
      $(".con03").append(shootingStar);
      setTimeout(() => shootingStar.remove(), 2000);
    }
    setInterval(createShootingStar, 3000);

    // 반짝이 효과
    function createSparkles() {
      for (let i = 0; i < 20; i++) {
        const sparkle = $('<div class="sparkle"></div>');
        sparkle.css({
          top: Math.random() * 100 + "%",
          left: Math.random() * 100 + "%",
          animationDelay: Math.random() * 4 + "s",
          animationDuration: Math.random() * 3 + 3 + "s",
        });
        $(".con03").append(sparkle);
      }
    }
    createSparkles();
  }

  // GSAP ScrollTrigger - 모바일/데스크탑 공통
  const rightList = $(".con03 ul")[0];

  if (isMobile) {
    // 모바일: 일반 스크롤
    gsap.utils.toArray(".con03 li").forEach((li, index) => {
      gsap.from(li, {
        scrollTrigger: {
          trigger: li,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 30,
        duration: 0.6,
        ease: "power2.out",
      });
    });
  } else {
    // 데스크탑: 스크롤 트리거
    const scrollHeight = rightList.scrollHeight - rightList.clientHeight;

    ScrollTrigger.create({
      trigger: ".con03",
      start: "top top",
      end: () => `+=${scrollHeight + 500}`,
      pin: true,
      pinSpacing: true,
      scrub: 1,
      onUpdate: (self) => {
        const scrollAmount = self.progress * scrollHeight;
        rightList.scrollTop = scrollAmount;
      },
    });

    gsap.utils.toArray(".con03 li").forEach((li, index) => {
      gsap.from(li, {
        scrollTrigger: {
          trigger: li,
          containerAnimation: null,
          start: "top bottom-=100",
          toggleActions: "play none none reverse",
        },
        x: 50,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        delay: index * 0.1,
      });
    });
  }

  // hover 효과
  $(".con03 li").each(function () {
    const $li = $(this);
    const $img = $li.find(".imgBox img");

    $li.on("mouseenter", function () {
      gsap.to(this, { y: -10, scale: 1.02, duration: 0.3, ease: "power2.out" });
      gsap.to($img, { scale: 1.1, duration: 0.5, ease: "power2.out" });
    });

    $li.on("mouseleave", function () {
      gsap.to(this, { y: 0, scale: 1, duration: 0.3, ease: "power2.out" });
      gsap.to($img, { scale: 1, duration: 0.5, ease: "power2.out" });
    });
  });

  // 리사이즈 대응
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!isMobile && canvas) {
        canvas.width = window.innerWidth;
        canvas.height = document.querySelector(".con03").offsetHeight;
      }
      ScrollTrigger.refresh();
    }, 250);
  });
});

// con04

$(document).ready(function () {
  const $slider = $(".disney");
  const $items = $(".disney li");
  const itemCount = $items.length;
  let currentIndex = 0;
  const itemWidth = 300;

  // 슬라이더 이동 함수
  function moveSlider(index) {
    if (index < 0) index = 0;
    if (index > itemCount - 4) index = itemCount - 4;

    currentIndex = index;
    const translateX = -(currentIndex * itemWidth);

    $slider.css("transform", `translateX(${translateX}px)`);
  }

  // 버튼 클릭
  $(".btn1").click(function () {
    moveSlider(currentIndex - 1);
    $(this).addClass("pulse");
    setTimeout(() => $(this).removeClass("pulse"), 300);
  });

  $(".btn2").click(function () {
    moveSlider(currentIndex + 1);
    $(this).addClass("pulse");
    setTimeout(() => $(this).removeClass("pulse"), 300);
  });

  // 자동 슬라이드 (옵션)
  let autoSlide = setInterval(() => {
    if (currentIndex >= itemCount - 4) {
      moveSlider(0);
    } else {
      moveSlider(currentIndex + 1);
    }
  }, 2000);

  // 마우스 오버시 자동 슬라이드 정지
  $(".slider-container").hover(
    function () {
      clearInterval(autoSlide);
    },
    function () {
      autoSlide = setInterval(() => {
        if (currentIndex >= itemCount - 4) {
          moveSlider(0);
        } else {
          moveSlider(currentIndex + 1);
        }
      }, 2000);
    }
  );

  // 카드 클릭 효과
  $items.click(function () {
    $(this).css("animation", "pulse 0.5s ease");
    setTimeout(() => {
      $(this).css("animation", "");
    }, 500);
  });
});
