(function ($) {
	"use strict";

  //========== PRELOADER ==========>
	$(window).on('load', function (event) {
		$('.preloader').delay(500).fadeOut(500);
	});
  //========== PRELOADER// ==========>

  //========== STICKY HEADER, BACK TO TOP ==========>	
	const headerArea = document.querySelectorAll('.header-area')
	headerArea.forEach(area => { 
		let height;
		let scrollUp = document.querySelector('.scroll-up')
		window.addEventListener('resize', ()=>{addHeaderHeight()})
		window.addEventListener('load', ()=>{addHeaderHeight()})
		function addHeaderHeight() {
			height = area.clientHeight
			document.documentElement.style.setProperty('--header-h', height + 'px')
		}
		window.addEventListener('scroll', ()=>{
			if (window.scrollY > height) {
					area.classList.add('sticky')
					scrollUp.classList.add('sticky')
			}else{
					area.classList.remove('sticky')
					scrollUp.classList.remove('sticky')
			}
		})
		scrollUp.addEventListener('click', ()=>{        
			document.body.scrollTop = 0;
			document.documentElement.scrollTop = 0;
		})
	});
  //========== STICKY HEADER, BACK TO TOP// ==========>

  //========== TEAM-SLIDER ==========>
	$('.team-slider').slick({
		slidesToShow: 3,
		slidesToScroll: 1,
		dots: false,
		arrows: false,
		centerMode: true,
		centerPadding: '0px',
		focusOnSelect: true,

		responsive: [{
				breakpoint: 1200,
				settings: {
					slidesToShow: 3,
				}
			},
			{
				breakpoint: 991,
				settings: {
					slidesToShow: 3,
				}
			},
			{
				breakpoint: 768,
				settings: {
					slidesToShow: 3,					
					centerMode: false,
					vertical: true,
					verticalSwiping: true,
					centerPadding: '0px',
				}
			},
			{
				breakpoint: 360,
				settings: {
					slidesToShow: 2,				
					centerMode: false,
					vertical: true,
					verticalSwiping: true,
					centerPadding: '0px',
				}
			}
		]
	});
  //========== TEAM-SLIDER// ==========>
  
  //========== HERO-TEXT SLIDER ==========>
  const HeroTextSlider = $(".hero-text-slider");
  	HeroTextSlider.slick({
		autoplay: true,
		slidesToShow: 1,
		slidesToScroll: 1,
		dots: true,
		arrows: false,
		vertical: true,
		verticalSwiping: true,
	});
  //========== HERO-TEXT SLIDER// ==========>

    //========== SKROLLR JS ==========>	
	var skrollrSetting = {
		forceHeight: false,
		smoothScrollingDuration: 500,
	}
	function doubleAction() {
		var s = skrollr.init(skrollrSetting);
		if (window.matchMedia("(max-width: 991px)").matches) {
		  s.destroy();
		} else {
		  s = skrollr.init(skrollrSetting)
		}
	}
	window.addEventListener('load', () => { doubleAction() })
	window.addEventListener('resize', () => { doubleAction() })
  //========== SKROLLR JS// ==========>

  //========== OFFSET MENU ==========>
  const openMenu = document.querySelectorAll('.open-menu')
  openMenu.forEach(btn => {
	const wrap = document.querySelector('.offset')
	btn.addEventListener('click', ()=>{
		wrap.classList.toggle('active')
	})

	window.addEventListener('click', (e)=>{
		if (!e.target.closest('.open-menu') && !e.target.closest('.offset')) {			
			wrap.classList.remove('active')
		}
	})
  });
  //========== OFFSET MENU// ==========>

})(jQuery);