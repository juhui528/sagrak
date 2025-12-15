$(function(){
  $(".p_box>a>figure").on({
    mouseover: function(){
      $(this).stop().animate({
        backgroundColor: "#c2dac6",
        boxShadow: "0 0 10px #ccc"
      },500,'easeOutSine');
    },
    mouseout: function(){
      $(this).stop().animate({
        backgroundColor: "#F0E6DB",
        boxShadow: "none"
      },500,'linear');
    }
  });

  //m_nav
  $(".ham").on('click', function () {
    $(".m_nav").stop().fadeIn();
  });
  $(".close").on('click', function () {
    $(".m_nav").stop().fadeOut();
  });





  // header scroll
  let lastScrollTop = 0;
      let isScroll = false;
      let header = $("header");
      let delta = 5 // 스크롤 감도
      let headerHeight = header.outerHeight();
      let heroHeight = $('.h_section').outerHeight(); // 히어로 섹션 높이

      $(window).on('scroll', function () {
        let scrollTop = $(this).scrollTop();
        console.log(scrollTop);


        // // 스크롤 인디케이터 업데이트
        // $('#scrollIndicator').text('스크롤: ' + scrollTop + 'px');

        // // 히어로 섹션 80% 이전에는 헤더 계속 숨김
        // if (scrollTop <= heroHeight * 0.2) {
        //     header.addClass('header_hidden header_scroll');
        //     isScroll = false;
        // } 
        

        // 스크롤 위치가 헤더 높이보다 클 때만 작동
        if (scrollTop > headerHeight) {
          // 스크롤 다운
          if (scrollTop > lastScrollTop && !isScroll) {
            header.addClass('header_hidden');
            header.addClass('header_scroll');
            isScroll = true;
          }
          // 스크롤 업
          else if (scrollTop < lastScrollTop && isScroll) {
            header.removeClass('header_scroll');
            header.addClass('header_hidden');
            isScroll = false
          }
          header.removeClass("header_hidden")
          // 최상단
        } else {
          header.addClass('header_hidden header_scroll');
          isScroll = false
        }

        lastScrollTop = scrollTop

      });


      $(window).on('scroll', function () {
        let w = $(window).scrollTop()
        let box = $(".side_btn").offset().top

        if (w > 1400) {
          $(".side_btn").css({ opacity: "1" });
        } else {
          $(".side_btn").css({ opacity: "0" });
        }

        if (w > 300) {
          $(".side_btn").fadeIn();
        } else {
          $(".side_btn").fadeOut();
        }
      });

      $(".side_btn").on('click', function () {
        $(window).scrollTop(0)
      });


      // let i = 0;
      // function slide(){
      //   if(2>i){
      //     i++;
      //   } else{
      //     i=0;
      //   }
      //   $(".view .view_i .v_contents .content_i figure").fadeOut(500);
      //   $(".view .view_i .v_contents .content_i figure").eq(i).fadeIn(1300);
      // };
      // setInterval(slide, 4000);


});
// brand section 
document.addEventListener("DOMContentLoaded", (event) => {
  
  gsap.registerPlugin(ScrollTrigger);

  // 배경 요소의 라디우스 애니메이션 (배경 요소의 선택자를 실제 요소에 맞게 변경하세요)
  gsap.to(".brand", {
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    scrollTrigger: {
      trigger: ".brand", // 트리거 요소
      start: "top top", // 스크롤 시작 지점
      end: "+=100", // 100px 스크롤 후 완료
      scrub: true, // 스크롤과 동기화
      // markers: true // 디버깅용 (개발 시에만 사용)
    }
  });
      
// 모든 .text-item 요소를 배열로 가져옵니다.
const textItems = gsap.utils.toArray(".text-item");

// 타임라인을 생성합니다.
const timeline = gsap.timeline();

// 마지막 텍스트를 제외한 모든 텍스트에 대해 '사라지고 -> 다음 텍스트 나타나는' 전환 효과를 만듭니다.
textItems.forEach((currentItem, index) => {
    // 마지막 아이템은 전환할 다음 아이템이 없으므로 루프에서 제외합니다.
    if (index < textItems.length - 1) {
        const nextItem = textItems[index + 1]; // 다음 텍스트 아이템

        timeline
            // 1. 현재 아이템이 위로 올라가며 사라집니다.
            .to(currentItem, {
                opacity: 0,
                y: -0,
                duration: 0.3,
                ease: "power2.in"
            // --- 이 부분의 숫자를 조절하여 간격을 늘립니다 ---
            }, "+=2") // 기존 "+=1"에서 "+=2"로 변경하여 대기 시간을 2배로 늘림
            
            // 2. 다음 아이템이 아래에서 올라오며 나타납니다.
            .to(nextItem, {
                opacity: 1,
                y: 0,
                duration: 0.3,
                ease: "power2.out"
            }, "<"); // "<" 기호: 바로 이전 애니메이션과 같은 시간에 시작
    }
});

timeline.to({}, { duration: 3 }); 

// 생성된 타임라인을 ScrollTrigger에 연결합니다.
ScrollTrigger.create({
    trigger: ".pin-container",
    animation: timeline,
    pin: true, 
    scrub: 1.5, 
    start: "top top", 
    // 스크롤 길이를 타임라인 길이에 맞춰 자동으로, 그리고 여유롭게 설정합니다.
    end: () => `+=${timeline.duration() * 500}`,
    anticipatePin: 1 
});
 });




// 자동 슬라이드
document.addEventListener('DOMContentLoaded', function () {
  // 모든 .slide 클래스를 가진 요소들을 한 번에 초기화
  var swipers = new Swiper(".slide", {
    slidesPerView: 4,
    spaceBetween: 24,
    loop: true,
    // autoplay 비활성화 - 수동으로 제어
    speed: 1500,
    // 슬라이드 클래스 명시적 지정
    slideClass: 's_con',
    breakpoints: {
      300: {
        slidesPerView: 1,
        spaceBetween: 16,
      },
      640: {
        slidesPerView: 2,
        spaceBetween: 16,
      },
      1200: {
        slidesPerView: 2,
        spaceBetween: 24,
      },
      1201: {
        slidesPerView: 3,
        spaceBetween: 24,
      },
      1400: {
        slidesPerView: 4,
        spaceBetween: 24,
      }
    },
    on: {
      init: function () {
        if (this.el.classList.contains('s2')) {
          console.log('Swiper s2 initialized (reverse direction)');
        } else {
          console.log('Swiper s1 initialized (normal direction)');
        }
        console.log('Slides count:', this.slides.length);
      }
    }
  });

  // 모든 Swiper 인스턴스를 동시에 제어
  setInterval(() => {
    swipers.forEach((swiper) => {
      if (swiper.el.classList.contains('s2')) {
        swiper.slidePrev(); // s2는 반대 방향
      } else {
        swiper.slideNext(); // s1은 정방향
      }
    });
  }, 1500);
});







