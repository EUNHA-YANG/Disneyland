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

$(document).ready(function () {
  // 캔버스 설정
  const canvas = document.getElementById("starCanvas");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = document.querySelector(".con03").offsetHeight;

  // 별 배열
  const stars = [];
  const starCount = 200;

  // 별 클래스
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

  // 별 생성
  for (let i = 0; i < starCount; i++) {
    stars.push(new Star());
  }

  // 애니메이션 루프
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach((star) => {
      star.update();
      star.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();

  // 유성 생성
  function createShootingStar() {
    const shootingStar = $('<div class="shooting-star"></div>');
    shootingStar.css({
      top: Math.random() * 50 + "%",
      left: Math.random() * 50 + 50 + "%",
    });
    $(".con03").append(shootingStar);

    setTimeout(() => {
      shootingStar.remove();
    }, 2000);
  }

  // 주기적으로 유성 생성
  setInterval(createShootingStar, 3000);

  // 반짝이 생성
  function createSparkles() {
    for (let i = 0; i < 30; i++) {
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

  // ===== GSAP ScrollTrigger 설정 =====

  const rightList = $(".con03 ul")[0];
  const scrollHeight = rightList.scrollHeight - rightList.clientHeight;

  // con03 섹션을 고정
  ScrollTrigger.create({
    trigger: ".con03",
    start: "top top",
    end: () => `+=${scrollHeight}`,
    pin: true,
    pinSpacing: true,
    scrub: true,
    onUpdate: (self) => {
      const scrollAmount = self.progress * scrollHeight;
      rightList.scrollTop = scrollAmount;
    },
    onLeave: () => {
      ScrollTrigger.refresh(); //
    },
  });

  // li 순차적나타나기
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

  // li hover 효과 (GSAP 사용)
  $(".con03 li").each(function () {
    const $li = $(this);
    const $img = $li.find(".imgBox img");
    const $imgBox = $li.find(".imgBox");

    $li.on("mouseenter", function () {
      gsap.to(this, {
        y: -10,
        scale: 1.02,
        duration: 0.3,
        ease: "power2.out",
      });

      gsap.to($img, {
        scale: 1.1,
        duration: 0.5,
        ease: "power2.out",
      });

      // 이미지 빛 효과
      gsap.to($imgBox.find("::after"), {
        left: "100%",
        duration: 0.5,
        ease: "power2.out",
      });
    });

    $li.on("mouseleave", function () {
      gsap.to(this, {
        y: 0,
        scale: 1,
        duration: 0.3,
        ease: "power2.out",
      });

      gsap.to($img, {
        scale: 1,
        duration: 0.5,
        ease: "power2.out",
      });
    });
  });

  // 리사이즈 대응
  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = document.querySelector(".con03").offsetHeight;
    ScrollTrigger.refresh();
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
