$(document).ready(function () {
    // 1. Bootstrap Scrollspy 활성화
    // body에 data 속성을 주입하여 상단 내비게이션(#gnb)과 본문 섹션들을 연동합니다.
    $('body').attr({
        'data-bs-spy': 'scroll',
        'data-bs-target': '#gnb',
        'data-bs-offset': '100' // 헤더 높이에 맞게 조절 (기본값)
    });

    // 2. 부드러운 스크롤 이동 (상단 메뉴 클릭 시)
    // 책갈피(A태그 기본 기능)로 툭툭 끊기며 이동하는 것을 막고 부드럽게 스크롤됩니다.
    $('#gnb a, ._btn a').on('click', function (e) {
        if (this.hash !== "") {
            e.preventDefault();
            const hash = this.hash;

            // 헤더가 fixed-top이므로 헤더 높이만큼 빼고 이동해야 본문이 가려지지 않습니다.
            const headerHeight = $('#header').outerHeight();
            const targetTop = $(hash).offset().top - headerHeight;

            $('html, body').animate({
                scrollTop: targetTop
            }, 500); // 0.5초 동안 부드럽게 이동
        }
    });


    // 3. Go Top 버튼 기능
    // 클릭 시 최상단으로 부드럽게 이동
    $('#gotop').on('click', function (e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: 0
        }, 500);
    });

    // (선택 사항) 스크롤 위치에 따라 Top 버튼 보이고 숨기기
    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 300) {
            $('#gotop').fadeIn();
        } else {
            $('#gotop').fadeOut();
        }
    });

    // body에 scrollspy 인스턴스 생성 및 타겟 지정
    const scrollSpy = new bootstrap.ScrollSpy(document.body, {
        target: '#gnb',
        offset: 120 // 헤더 높이가 있으므로 여유 있게 offset을 줍니다 (픽셀 단위)
    });

    // (선택) 스크롤할 때마다 부트스트랩 스파이 새로고침 (컨텐츠 높이가 동적일 때 필수)
    $(window).on('scroll', function () {
        scrollSpy.refresh();
    });

    // 부드러운 스크롤 이동 기능은 기존 그대로 유지...
    const swiper202607091005 = new Swiper('#swiper.swiper', {      
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false, 
        },
        pagination: {
            el: '#swiper .swiper-pagination',
            // type : "fraction",
            clickable: true, 
        },
    });

    const swiperMulti = new Swiper('#swiper-multi', {
        // [기본값] 모바일 (sm 미만, 즉 576px 미만): 1.2개 노출
        slidesPerView: 1.2,
        slidesPerGroup: 1,
        centeredSlides: true,
        loop: false,
        spaceBetween: 20,
        navigation: {
            nextEl: '#swiper-multi .swiper-button-next',
            prevEl: '#swiper-multi .swiper-button-prev',
        },

        // 반응형 브레이크포인트 설정 (Mobile First 방식)
        breakpoints: {
            // 화면 너비가 576px 이상일 때 (sm 사이즈)
            576: {
                slidesPerView: 1.2, // 요청하신 조건에 맞게 유지 또는 미세 조정 가능
            },
            // 화면 너비가 768px 이상일 때 (md 사이즈)
            768: {
                slidesPerView: 2.3,
            },
            // 화면 너비가 992px 이상일 때 (lg 사이즈 이상, 그 외)
            992: {
                slidesPerView: 4,
                centeredSlides: false, // 💡 꿀팁: 4개 꽉 찰 때는 센터모드를 끄는 게 더 자연스러울 수 있습니다. 필요 시 주석 해제하세요!
            }
        }
    });
});