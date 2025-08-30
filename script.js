  function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

$(document).ready(function() {

    const $megamenus = $('.has-megamenu');
    
    function restructureForMobile() {
        $megamenus.each(function() {
            const $menu = $(this);
            if ($menu.data('isMobile')) return;

            const $categories = $menu.find('.category-item');
            const $subcontents = $menu.find('.subcategory-content');

            $categories.each(function() {
                const $category = $(this);
                const categoryId = $category.data('category');
                const $contentToMove = $subcontents.filter(`#${categoryId}`);
                $category.after($contentToMove);
                  $categories.first().removeClass('active');
            });
            
            $menu.data('isMobile', true);
        });
    }

    function restoreForDesktop() {
        $megamenus.each(function() {
            const $menu = $(this);
            if (!$menu.data('isMobile')) return;

            const $subcategoriesColumn = $menu.find('.subcategories-column');
            const $subcontents = $menu.find('.subcategory-content'); // Now they are scattered
            $subcategoriesColumn.append($subcontents);
            
            $menu.data('isMobile', false);
        });
    }

    // --- Initial State and Resize Handler ---
    let isMobileView = window.innerWidth <= 991;

    if (isMobileView) {
        restructureForMobile();
        
    }

    $(window).on('resize', function() {
        const wasMobile = isMobileView;
        isMobileView = window.innerWidth <= 991;

        if (isMobileView && !wasMobile) {
            restructureForMobile();
        } else if (!isMobileView && wasMobile) {
            restoreForDesktop();
        }

        if (!isMobileView) {
            closeMenu();
            $('.sub-menu-content, .megamenu-container, .subcategory-content').css('display', '');
            $('.nav-item, .category-item').removeClass('is-open is-active');
            
            $('.has-megamenu').each(function() {
                 const $firstCategory = $(this).find('.category-item').first();
                 if ($firstCategory.length) {
                     $(this).find('.category-item').removeClass('active');
                     $(this).find('.subcategory-content').removeClass('active');
                     $firstCategory.addClass('active');
                     const categoryId = $firstCategory.data('category');
                     $(this).find(`#${categoryId}`).addClass('active');
                 }
            });
        }
    });

    // --- Event Handlers ---
    function openMenu() {
        $('.main-nav').addClass('is-open');
        $('.menu-overlay').addClass('is-visible');
        $('body').addClass('no-scroll');
    }

    function closeMenu() {
        $('.main-nav').removeClass('is-open');
        $('.menu-overlay').removeClass('is-visible');
        $('body').removeClass('no-scroll');
        // Reset accordion state on menu close
        $('.nav-item.is-open').removeClass('is-open').children('.sub-menu-content, .megamenu-container').slideUp(0);
        $('.category-item.is-active').removeClass('is-active').next('.subcategory-content').slideUp(0);
    }

    $('.mobile-menu-toggle').on('click', openMenu);
    $('.sidebar-close-btn, .menu-overlay').on('click', closeMenu);

    $('.has-submenu > a, .has-megamenu > a').on('click', function(e) {
        if (window.innerWidth <= 991) {
            e.preventDefault();
            const $parentLi = $(this).parent();
            const $submenu = $parentLi.children('.sub-menu-content, .megamenu-container');
            $parentLi.toggleClass('is-open');
            $submenu.slideToggle(300);
            $parentLi.siblings('.is-open').removeClass('is-open')
                .children('.sub-menu-content, .megamenu-container').slideUp(300);
        }
    });

    // Use event delegation for click handler as DOM is changing
    $('.main-nav').on('click', '.category-item', function(e) {
        if (window.innerWidth <= 991) {
            e.preventDefault();
            e.stopPropagation();
            const $category = $(this);
            const $content = $category.next('.subcategory-content');
            $category.toggleClass('is-active');
            $content.slideToggle(300);
            $category.siblings('.category-item.is-active').removeClass('is-active')
                .next('.subcategory-content').slideUp(300);
        }
    });

    $('.has-megamenu').each(function() {
        const $menuContainer = $(this);
        const $categories = $menuContainer.find('.category-item');
        const $subcategories = $menuContainer.find('.subcategory-content');

        function activateDesktopCategory($category) {
            const categoryId = $category.data('category');
            $categories.removeClass('active');
            $menuContainer.find('.subcategory-content').removeClass('active');
            $category.addClass('active');
            $menuContainer.find(`#${categoryId}`).addClass('active');
        }

        if (window.innerWidth > 991) {
            $categories.first().addClass('active');
            $menuContainer.find(`#${$categories.first().data('category')}`).addClass('active');
        }

        $menuContainer.on('mouseenter', '.category-item', function() {
            if (window.innerWidth > 991) {
                activateDesktopCategory($(this));
            }
        });
    });
});

  $(document).ready(function(){
    function resize(){   
        var calculatePadding = parseInt($('header').css("height"));
        
            $(".body-content").css({
                "padding-top": calculatePadding + "px"
            });
        
    }

    resize(); 
    $(window).resize(function(){ 
        resize();
    });
});

 $('.user').on('mouseenter',function(){
    $('.user-menu').addClass('active'); 
  })

   $('body').on('mouseover',function(e){
    if(!e.target.closest('.user')){
    $('.user-menu').removeClass('active');
    // $('.cart-menu-container').removeClass('active');
    }
  })
$(document).ready(function(){
            var articlesCarousel = $('#baner-owl').owlCarousel({
                rtl: true,
                loop: true,
                margin: 10,
                nav: false,
                dots: true,
                center: true,
                autoplay: true,
                autoplayTimeout: 5000,
                autoplayHoverPause: true,
                smartSpeed: 1000,
                // stagePadding: 100,
                responsive: {
                    0: {
                        items: 1,
                        
                    },
                    
                  
                }
            });
            
            // Custom Navigation
            $('#baner-right').click(function() {
                articlesCarousel.trigger('prev.owl.carousel');
            });
            
            $('#baner-left').click(function() {
                articlesCarousel.trigger('next.owl.carousel');
            });
        });


//galery-tabs

   $(document).ready(function(){

        const owlOptions = {
            loop: true,
            // margin: 30,
            nav: true, 
            dots: false, 
            rtl: true, 
            responsive:{
                0:{
                    items:1.5
                },
                600:{
                    items:2
                },
                768:{
                    items:3
                },
                1024:{
                    items:4 
                }
            }
        };

        $('.tab-link').on('click', function(){
            const tabId = $(this).data('tab');

            $('.tab-link').removeClass('active');
            $('.tab-pane').removeClass('active');

            $(this).addClass('active');
            $('#' + tabId).addClass('active');

            const activeCarousel = $('#' + tabId).find('.owl-carousel');
            
           
            if (!activeCarousel.hasClass('owl-loaded')) {
                activeCarousel.owlCarousel(owlOptions);
            }
        });

        $('.tab-pane.active .owl-carousel').owlCarousel(owlOptions);

    });
$(document).ready(function() {
    const initializeOwlCarousel = () => {
        const advantagesContainer=$('.services-grid')
        if (window.innerWidth > 768) {
            if (typeof advantagesContainer.data('owl.carousel') != 'undefined') {
                advantagesContainer.data('owl.carousel').destroy();
              }
              advantagesContainer.removeClass('owl-carousel');
            
        } else if(window.innerWidth <= 768) {
            if (!$('.services-grid').hasClass('owl-carousel')) {
                $('.services-grid').addClass('owl-carousel').owlCarousel({
                    rtl: true,
                    items: 1,
                    
                    dots: true,
                    loop: true,
                    // autoplay: true,
                    // autoplayTimeout: 3000,
                    // autoplayHoverPause: true,
                    responsive: {
                        0: {
                            items: 3
                        },
                        480: {
                            items: 3.5
                        },
                        576: {
                            items: 4
                        },
                        768: {
                            items: 5
                        },
                        1200: {
                            items: 6
                        },
                        
                    }
                });
            }
        }
    };

    initializeOwlCarousel();
    $(window).resize(initializeOwlCarousel);

  
});
          $(document).ready(function(){
             var productCarousel = $('#products-owl').owlCarousel({
                rtl: true,
                loop: true,
                // margin: 20,
                nav: true,
                dots: false,
                autoplay: true,
                autoplayTimeout: 5000,
                autoplayHoverPause: true,
                navText: ['<i class="bi bi-chevron-right"></i>', '<i class="bi bi-chevron-left"></i>'],
                responsive: {
                    0: {
                        items: 2
                    },
                    576: {
                        items: 2
                    },
                    768: {
                        items: 4
                    },
                    992: {
                        items: 4
                    },
                    1200: {
                        items: 4
                    }
                },
                });
                   // Custom Navigation
            $('.nav-right').click(function() {
               productCarousel.trigger('prev.owl.carousel');
            });
            
            $('.nav-left').click(function() {
                productCarousel.trigger('next.owl.carousel');
            });
                
            });


           $(document).ready(function(){
        $('#logos-panel').owlCarousel({
            loop: true,
            margin: 30,
            nav: false, 
            dots: false,
            rtl: true,
            autoplay: true, 
            autoplayTimeout: 3000, 
            autoplayHoverPause: true, 
            responsive:{
                0:{ 
                    items: 3
                },
                600:{ 
                    items: 4
                },
                1000:{ 
                    items: 6
                }
            }
        });
    });


            
           
       
         $(document).ready(function(){
            var articlesCarousel = $('.articles-carousel').owlCarousel({
                rtl: true,
                loop: true,
                // margin: 20,
                nav: false,
                dots: false,
                center: true,
                autoplay: true,
                autoplayTimeout: 5000,
                autoplayHoverPause: true,
                smartSpeed: 1000,
                stagePadding: 100,
                responsive: {
                    0: {
                        items: 1.2,
                        stagePadding: 10
                    },
                    576: {
                        items: 1.3,
                        stagePadding: 50
                    },
                    768: {
                        items: 1.5,
                        stagePadding: 70
                    },
                    992: {
                        items: 2.7,
                        stagePadding: 70
                    },
                    1200: {
                        items: 2.9,
                        stagePadding: 100
                    },
                    1600: {
                        items: 3,
                        stagePadding: 120
                    }
                }
            });
            
            // Custom Navigation
            $('.carousel-prev').click(function() {
                articlesCarousel.trigger('prev.owl.carousel');
            });
            
            $('.carousel-next').click(function() {
                articlesCarousel.trigger('next.owl.carousel');
            });
        });

          $(document).ready(function(){
             var productCarousel = $('#new-pro-owl').owlCarousel({
                rtl: true,
                loop: true,
                margin: 20,
                nav: true,
                dots: false,
                autoplay: true,
                autoplayTimeout: 5000,
                autoplayHoverPause: true,
                navText: ['<i class="bi bi-chevron-right"></i>', '<i class="bi bi-chevron-left"></i>'],
                responsive: {
                    0: {
                        items: 1.5
                    },
                    576: {
                        items: 2
                    },
                    768: {
                        items: 2.6
                    },
                    992: {
                        items: 4
                    },
                    1200: {
                        items: 4
                    },
                      1600: {
                        items: 5
                    }
                },
                });
                   $('.nav-right').click(function() {
               productCarousel.trigger('prev.owl.carousel');
            });
            
            $('.nav-left').click(function() {
                productCarousel.trigger('next.owl.carousel');
            });
                
            });


            $('.map-point').each(function() {
        const point = $(this);
        
        
        const tooltip = $('<div class="point-tooltip"></div>');
        point.append(tooltip);
        
        
        const city = point.data('city');
        const projects = point.data('projects');
        
        let content = `<strong>${city}</strong>`;
        if (projects) content += `<br>${projects} نمایندگی فعال`;
        
        tooltip.html(content);
        
      
        point.on('mouseenter', function() {
            tooltip.addClass('show');
        });
        
        point.on('mouseleave', function() {
            tooltip.removeClass('show');
        });
    })
    
   





//search-function

$(document).ready(function() {
   

    $('.search').on('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        openSearchOverlay();
    });
    
    function openSearchOverlay() {
        $('.search-overlay').addClass('active');
        setTimeout(function() {
            $('.search-form input').focus();
        }, 500);
        
        $('body').css('overflow', 'hidden');
    }
    
    $(document).on('click', '.close-search', function() {
        closeSearchOverlay();
    });
    
    $(document).on('click', '.search-overlay', function(e) {
        if ($(e.target).closest('.search-container').length === 0) {
            closeSearchOverlay();
        }
    });
    
    $(document).on('keydown', function(e) {
        if (e.key === 'Escape' && $('.search-overlay').hasClass('active')) {
            closeSearchOverlay();
        }
    });
    
    function closeSearchOverlay() {
        $('.search-overlay').removeClass('active');
        
        
        setTimeout(function() {
            $('body').css('overflow', '');
        }, 300);
    }
    
   
    
    
 
});


//footer-responsive-accordion

$(document).ready(function() {
 
  $('.footer-column.large').each(function() {
    if ($(this).find('.contact-column').length) {
      $(this).addClass('contact-column-wrapper');
    }
    if ($(this).find('.social-column').length) {
      $(this).addClass('social-column-wrapper');
    }
  });
  
  function setupFooterAccordion() {
    if (window.innerWidth < 992) {
      $('.footer-column:not(.contact-column-wrapper):not(.social-column-wrapper) h3').off('click');
      
      $('.footer-column:not(.contact-column-wrapper):not(.social-column-wrapper) h3').on('click', function() {
        const column = $(this).parent('.footer-column');
        
        if (column.hasClass('active')) {
          column.removeClass('active');
          column.find('ul').slideUp(300);
          return;
        }
        
        $('.footer-column:not(.contact-column-wrapper):not(.social-column-wrapper)').removeClass('active');
        $('.footer-column:not(.contact-column-wrapper):not(.social-column-wrapper) ul').slideUp(300);
        
        column.addClass('active');
        column.find('ul').slideDown(300);
      });
      
      $('.footer-column:not(.contact-column-wrapper):not(.social-column-wrapper) ul').hide();
      
    } else {
      $('.footer-column h3').off('click');
      $('.footer-column').removeClass('active');
      $('.footer-column ul').show();
    }
  }
  
  setupFooterAccordion();
  
  let resizeTimer;
  $(window).on('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
      setupFooterAccordion();
    }, 250);
  });
});

$(document).ready(function() {
    // Language dropdown functionality
    $('.language-option').off('click').on('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        $('.language-option').removeClass('active');
        
        $(this).addClass('active');
        
        const selectedFlag = $(this).find('.language-flag').attr('src');
        const selectedName = $(this).find('.language-text').text();
        const selectedLang = $(this).attr('data-lang');
        

        $('.language-selector .language-flag').attr('src', selectedFlag);
        $('.language-selector .language-name').text(selectedName);
        
      
        
       
    });
    
   
    
    $(document).on('click', function(e) {
        if (!$(e.target).closest('.lang').length) {
            $('.language-dropdown').removeClass('show');
        }
    });
});
