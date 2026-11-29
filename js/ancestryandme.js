 
$(document).ready(function () {
  // Run a function at most once per animation frame, however many scroll
  // events fire in between (scroll handlers used to run on every event).
  function oncePerFrame(fn) {
    let queued = false;
    return function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; fn(); });
    };
  }


  
  // === Cached DOM Elements ===
  const $window = $(window);
  const $body = $('body');

  const $questions = $('.page');
  const $navNumbers = $('.navigator .number');
  const $filterTags = $('.filter .tag');

  const $intro = $('.introduction');
  const $introContent = $('.intro-content');
  const $fullContent = $('.full-content');

  const $navigator = $('.navigator');
  const $pageBody = $('.page-body');
  const $sectionBody = $('.section-body');

  const $navLinks = $('.nav-link');
  const $startKit = $('.start-kit');
  const $goHome = $('.go-home');
  const $continueLink = $('.continue-link');

  const $homeSection = $('#home');
  const $breathsSection = $('#breaths');

  const $sectionLinks = $('.section-jump');

  let recentlyEnteredHome = false;
  // After the header's home link resets the filters, briefly ignore the
  // home-section observer (replaces two flags shared between handlers).
  let suppressHomeIntroUntil = 0;




const $openNavBtn = $('.open-navigator');
const $openIntroBtn = $('.open-intro');
const $closeNavBtn = $('.close-navigator');
const $closeIntroBtn = $('.close-intro');

const $mobileNavigatorBtn = $('.open-navigator');
const $mobileIntroBtn = $('.open-intro');


 
const $logo = $('#logo');
const $logoImg = $('#logo-img');
const logoHome = '/ancestryandme/logo-red.png';
const logoNav = '/ancestryandme/logo-pink.png';


const $subLogo = $('#sub-logo');

const $blobContainer = $('.blob-container');


const $introToggleBtn = $('#desktop-intro-toggle'); 

 const scrollY = window.scrollY || window.pageYOffset;
    // const viewportHeight = window.innerHeight;


function updateQuestionCount() {
  const visibleQuestions = $('.question:visible').length;
  $('#question-count').text(visibleQuestions);
}

function setupPrintLink() {
  $('#print-link').on('click', function (e) {
    e.preventDefault();
    window.print();
  });
}

// Run once
updateQuestionCount();
setupPrintLink();

// Observe the container, not each individual .question
// Recount only when a page or question is shown/hidden (filtering), once
// per frame. It used to recount - and force a layout - on every class
// change anywhere in the page, including the ones scrolling makes.
let countQueued = false;
const observerQ = new MutationObserver((mutations) => {
  const relevant = mutations.some((m) => m.type === 'childList' ||
    (m.target.classList && (m.target.classList.contains('page') || m.target.classList.contains('question'))));
  if (!relevant || countQueued) return;
  countQueued = true;
  requestAnimationFrame(() => { countQueued = false; updateQuestionCount(); });
});
const container = document.querySelector('.page-body'); // <-- Change this to your actual container

if (container) {
  observerQ.observe(container, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['style', 'class'],
  });
}





 document.querySelectorAll('.floating-char').forEach(char => {
    const container = document.querySelector('.blob-container');
    const containerWidth = container.offsetWidth;
    const containerHeight = container.offsetHeight;

    const randomX = Math.floor(Math.random() * (containerWidth - 100));
    const randomY = Math.floor(Math.random() * (containerHeight - 100));

    char.style.left = `${randomX}px`;
    char.style.top = `${randomY}px`;

    // Optional: Random animation delay for staggered motion
    const delay = Math.random() * 5;
    char.style.animationDelay = `${delay}s`;
  });



  
// The blob shapes morph continuously. Pause them while the blob area is
// hidden or off screen, and resume when it's visible again.
const blobAnimations = [];
let blobsVisible = true;
function setBlobsVisible(visible) {
  if (visible === blobsVisible) return;
  blobsVisible = visible;
  blobAnimations.forEach((a) => (visible ? a.resume() : a.pause()));
}
(function watchBlobs() {
  const container = document.querySelector('.blob-container');
  if (!container) return;
  let onScreen = true;
  const update = () => setBlobsVisible(onScreen && !document.hidden && !container.classList.contains('hide') && container.offsetParent !== null);
  if (window.IntersectionObserver) {
    new IntersectionObserver((entries) => { onScreen = entries[0].isIntersecting; update(); }).observe(container);
  }
  new MutationObserver(update).observe(container, { attributes: true, attributeFilter: ['class', 'style'] });
  document.addEventListener('visibilitychange', update);
})();

function animateBlob(blobId, pathList) {
  const blob = document.querySelector(`#${blobId}`);
  if (!blob) return;
  let i = 0;
  let current = null;
  let paused = false;
  blobAnimations.push({
    pause() { paused = true; if (current) current.pause(); },
    resume() { paused = false; if (current) current.play(); },
  });
  function next() {
    current = anime({
      targets: blob,
      d: [{ value: pathList[i] }],
      duration: 4000,
      easing: 'easeInOutSine',
      autoplay: !paused && blobsVisible,
      complete: next
    });
    i = (i + 1) % pathList.length;
  }
  next();
}

// Blob 1 (striped)
animateBlob("blob1", [
  "M120,130 C100,90 180,70 210,100 C240,130 200,190 150,170 Z",
  "M130,140 C90,110 170,80 220,110 C250,140 210,200 160,180 Z",
  "M125,125 C105,85 190,60 205,110 C235,140 190,195 145,160 Z"
]);

// Blob 2
animateBlob("blob2", [
  "M100,300 C70,270 170,250 190,300 C210,350 140,360 100,300 Z",
  "M90,290 C60,270 180,240 200,300 C220,360 130,370 90,290 Z",
  "M110,310 C80,280 160,260 180,310 C200,360 150,350 110,310 Z"
]);

// Blob 3
animateBlob("blob3", [
  "M200,340 C180,300 280,320 270,370 C260,410 220,400 200,340 Z",
  "M210,330 C190,310 290,310 280,370 C270,420 230,410 210,330 Z",
  "M190,350 C170,320 270,330 260,370 C250,400 210,390 190,350 Z"
]);

// Blob 4
animateBlob("blob4", [
  "M300,410 C290,360 370,390 360,440 C350,480 310,460 300,410 Z",
  "M310,420 C300,370 360,400 350,450 C340,490 320,470 310,420 Z",
  "M290,400 C280,350 380,390 370,440 C360,470 300,460 290,400 Z"
]);

// Blob 5 (dashed)
animateBlob("blob5", [
  "M400,300 C380,260 460,260 460,310 C460,340 420,350 400,300 Z",
  "M410,310 C390,270 450,270 470,310 C470,350 430,360 410,310 Z",
  "M390,290 C370,250 470,250 450,310 C450,340 410,340 390,290 Z"
]);

// Blob 6 (dotted fill)
animateBlob("blob6", [
  "M500,400 C520,500 580,600 600,700 C620,800 700,780 680,660 C660,540 580,440 520,400 Z",
  "M510,410 C530,490 590,610 610,690 C630,790 690,770 670,650 C650,530 570,430 530,410 Z",
  "M495,395 C515,505 575,605 595,695 C615,795 705,785 685,665 C665,545 585,445 525,395 Z"
]); 



$introToggleBtn.on('click', function () {
  const isOpen = !$intro.hasClass('hidden');

  if (isOpen) {
    $intro.addClass('hidden shrinking');
    $introToggleBtn.removeClass('intro-open').addClass('intro-closed');
    $('body').removeClass('no-scroll');
  } else {
    $intro.removeClass('hidden shrinking expanded').addClass('visible default');
  

    $introToggleBtn.removeClass('intro-closed').addClass('intro-open');
    $('body').addClass('no-scroll');
  }
});


 
       



function checkSubLogoVisibility() {
  const scrollTop = $(window).scrollTop();
  const homeHeight = $('#home').outerHeight();

  if (scrollTop > homeHeight - 100) {
    $subLogo.addClass('hide');

      if ( window.innerWidth < 768) {
         $blobContainer.addClass('hide');
      }


    
    
 

  } else {
    $subLogo.removeClass('hide'); 

 

  }
}

// Run on scroll (once per frame) and page load
$(window).on('scroll', oncePerFrame(checkSubLogoVisibility));
checkSubLogoVisibility();





// Function to update logo
function updateLogo() {
  const isNavigatorOpen = $navigator.hasClass('visible');
  const expectedSrc = isNavigatorOpen ? logoNav : logoHome;

  if (($logoImg.attr('src') !== expectedSrc )  && window.innerWidth > 768) {
    $logoImg.attr('src', expectedSrc);
  }

  // Shrink main logo + hide sub-logo by toggling class on <body>

  if ($navigator.hasClass('visible')) {

   $blobContainer.addClass('hide');
    

  } else {
    $blobContainer.removeClass('hide');
     
  }


  if (window.innerWidth > 768) {

  $body.toggleClass('navigator-open', isNavigatorOpen);


  if ($navigator.hasClass('visible')) {
    $subLogo.addClass('hide');
    


    $navigator.off('scroll.logoHide').on('scroll.logoHide', () => {
      const scrollTop = $navigator.scrollTop();
      if (scrollTop > 10) {
        $logo.addClass('hide');
      } else {
        $logo.removeClass('hide');
      }
    });
  } else {
    $navigator.off('scroll.logoHide');
    $logo.removeClass('hide');

    $subLogo.removeClass('hide');
  }



  }
 

  // if (isNavigatorOpen  && window.innerWidth > 768) {
  //   $navigator.on('scroll.logoFade', () => {
  //     const scrollTop = $navigator.scrollTop();
  //     if (scrollTop > 10) {
  //       $logo.css('opacity', '0');
  //     } else {
  //       $logo.css('opacity', '1');
  //     }
  //   });
  // } else {
  //   $navigator.off('scroll.logoFade');
  //   $logo.css('opacity', '1'); // reset
  // }

  

  
}

 

// // Call on navigation toggle
// $mobileNavigatorBtn.on('click', function () {
//   togglePanel($mobileNavigatorBtn, $navigator, 'navigator');
//   setTimeout(updateLogo, 10); // small delay to wait for class toggle
// });

// $mobileIntroBtn.on('click', function () {
//   togglePanel($mobileIntroBtn, $intro, 'intro');
//   setTimeout(updateLogo, 10);
// });

// // Also update logo on scroll into #home (observer already exists)
// homeIntroObserver.observe($homeSection[0]);

// Update on load
updateLogo();





  // ========== Topic Filter Logic ==========

  // Each filter tag names its topic in data-topic (e.g. data-topic="Labor"),
  // matching the Theme class on the question pages. The first word of the
  // label is only a fallback, so renaming a label can't break a filter.
  function getTopicKey(text) {
    return text.trim().split(' ')[0];
  }
  function tagTopic(tag) {
    return tag.getAttribute('data-topic') || getTopicKey($(tag).text());
  }
  // The topic of a page: the filter topic its classes include, if any.
  const allTopics = $filterTags.map(function () { return tagTopic(this); }).get().filter((t) => t !== 'All');
  function pageTopic(page) {
    return page ? allTopics.find((t) => page.classList.contains(t)) || null : null;
  }

  let activeTopic = 'All';

  // Nav number elements by question number.
  const navNumberById = {};
  $navNumbers.each(function () { navNumberById[$(this).text().trim()] = this; });
  let activeNavNumber = null;

  function updateNavNumberStates(currentId) {
    const el = navNumberById[currentId] || null;
    if (el === activeNavNumber) return;
    if (activeNavNumber) activeNavNumber.classList.remove('active');
    if (el) el.classList.add('active');
    activeNavNumber = el;
  }

  function updateTopicFilteredClass(currentId) {
    const topic = pageTopic(document.getElementById(currentId));
    $filterTags.each(function () {
      this.classList.toggle('filtered', topic !== null && tagTopic(this) === topic);
    });
  }

  // Animated scroll that replaces (not queues behind) any running one. It
  // stops as soon as the visitor touches, swipes or scrolls (see below).
  function scrollToElement($el, duration, done) {
    if (!$el || !$el.length) return;
    $('html, body').stop(true).animate({ scrollTop: $el.offset().top }, duration, done);
  }

  // Shows only the pages of one topic ('All' shows everything). Home and
  // the breaths section are hidden while a topic is selected, on purpose.
  function applyFilter(topic, opts) {
    const scroll = !opts || opts.scroll !== false;
    activeTopic = topic;
    $filterTags.each(function () {
      const on = tagTopic(this) === topic;
      $(this).toggleClass('active', on).toggleClass('inactive', !on).removeClass('filtered')
        .attr('aria-pressed', on ? 'true' : 'false');
    });
    lastActiveId = null;

    if (topic === 'All') {
      $questions.show();
      $navNumbers.removeClass('filtered unfiltered');
      invalidatePagePositions();
      updateQuestionCount();
      if (scroll) scrollToElement($breathsSection, 400);
      return;
    }

    $questions.hide();
    const $matchingPages = $questions.filter(function () {
      return this.classList.contains(topic);
    }).show();
    const matchingIds = new Set($matchingPages.map(function () { return this.id; }).get());
    $navNumbers.each(function () {
      const on = matchingIds.has($(this).text().trim());
      $(this).toggleClass('filtered', on).toggleClass('unfiltered', !on);
    });
    invalidatePagePositions();
    updateQuestionCount();
    if (scroll) scrollToElement($matchingPages.first(), 400, updateActiveOnScroll);
  }

  // Positions of the visible pages, measured once and reused until the
  // layout changes (resize, filtering, images loading...). Measuring every
  // page on every scroll event forced dozens of layouts per event.
  let pagePositions = null;
  function invalidatePagePositions() { pagePositions = null; }
  function getPagePositions() {
    if (!pagePositions) {
      pagePositions = $('.page:visible').map(function () {
        return { id: $(this).attr('id'), top: $(this).offset().top };
      }).get();
    }
    return pagePositions;
  }
  $window.on('resize load', invalidatePagePositions);
  if (window.ResizeObserver && $pageBody[0]) {
    new ResizeObserver(invalidatePagePositions).observe($pageBody[0]);
  }

  let lastActiveId = null;
  function updateActiveOnScroll() {
    let currentId = null;
    const scrollTop = $window.scrollTop();
    const windowHeight = $window.height();

    getPagePositions().forEach(function (page) {
      if (scrollTop >= page.top - windowHeight / 2) {
        currentId = page.id;
      }
    });

    if (currentId && currentId !== lastActiveId) {
      lastActiveId = currentId;
      updateNavNumberStates(currentId);
      if (activeTopic === 'All') {
        updateTopicFilteredClass(currentId);
      }
    }
  }

  $window.on('scroll', oncePerFrame(updateActiveOnScroll));

  // Click to jump to question number. Bound on the number's link so it
  // also works from the keyboard (Enter on the focused link).
  $navNumbers.closest('a').on('click', function (e) {
    e.preventDefault();
    const targetId = $(this).find('.number').text().trim();
    const $target = $('#' + targetId);
    if (!$target.length) return;

    // Jumping to a question outside the current topic shows all topics.
    if (activeTopic !== 'All' && pageTopic($target[0]) !== activeTopic) {
      applyFilter('All', { scroll: false });
    }
    scrollToElement($target, 400, updateActiveOnScroll);
  });

  // Topic filter tag click
  $filterTags.on('click', function (e) {
    e.preventDefault();
    const topic = tagTopic(this);
    if (topic === activeTopic) return; // already showing this topic
    applyFilter(topic);
  });

  // ========== Section Header Scroll & Highlight ==========

  const sectionIds = ['#exploring', '#reflecting', '#initiating', '#visualizing', '#breaths'];

  $navLinks.on('click', function () {
    scrollToElement($($(this).data('target')), 500);
  });

  // Filter tags and Part headings are clickable spans/headings: let them be
  // used from the keyboard like buttons (Enter or Space).
  $filterTags.add($navLinks).on('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      $(this).trigger('click');
    }
  });

  // Stop animated scrolling as soon as the visitor touches, swipes or
  // scrolls, so it never pulls against them.
  window.addEventListener('touchstart', () => $('html, body').stop(true), { passive: true });
  window.addEventListener('wheel', () => $('html, body').stop(true), { passive: true });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = `#${entry.target.id}`;
        const $nav = $(`.nav-link[data-target='${id}']`);

        

        if (entry.isIntersecting && window.innerWidth > 768) {
          $nav.addClass('active');
          if (['#exploring', '#reflecting', '#initiating', '#visualizing', '#breaths'].includes(id)) {
            $navigator.addClass('visible');
            $pageBody.addClass('shrinked');
            updateLogo();

             

          }
        } else {
          $nav.removeClass('active');
          updateLogo(); 
        }
      });
    },
    { threshold: 0.5 }
  );

  sectionIds.forEach(id => {
    const section = document.querySelector(id);
    if (section) observer.observe(section);
  });

  // Breathing Characters
  const characters = ["*", "?", "‡", "“"];
  let index = 0;
  setInterval(() => {
    index = (index + 1) % characters.length;
    const el = document.getElementById('breath-symbol');
    el.textContent = characters[index];
  }, 8000);

  // Reset filters and scroll to #home
  $('h2 a[href="#home"]').on('click', function (e) {
    e.preventDefault();
    


    // $('html, body').animate({
    //   scrollTop: $homeSection.offset().top
    // }, 250);
    suppressHomeIntroUntil = Date.now() + 100;
    applyFilter('All', { scroll: false });
  });

  // Start Kit click

  $startKit.on('click', function (e) {
    e.preventDefault();
    if ($breathsSection.length ) {
      $('html, body').animate({
        scrollTop: $breathsSection.offset().top
      }, 0);
    }

      if (window.innerWidth > 768) {
    $navigator.addClass('visible');
      }

    $pageBody.addClass('shrinked');
    $intro.removeClass('visible expanded');
    $body.removeClass('no-scroll');
    updateLogo();
  });

 

  



  // Combined observer for #home section
let homeIntroObserver = null;
if ($homeSection.length && window.innerWidth > 768)  {
homeIntroObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && Date.now() > suppressHomeIntroUntil) {

      // SCROLLING INTO HOME

      $navigator.removeClass('visible');
      $pageBody.removeClass('shrinked');
      $intro.removeClass('hidden shrinking expanded').addClass('visible default');

      $introToggleBtn.addClass('intro-open').removeClass('intro-closed');


      $introContent.fadeIn();
      $fullContent.hide();
      $body.removeClass('no-scroll');
      updateLogo();

      // ✅ Add the lock here:
      recentlyEnteredHome = true;
      setTimeout(() => {
        recentlyEnteredHome = false;
      }, 500);
    }
  });
}, { threshold: 0.6 });


  homeIntroObserver.observe($homeSection[0]);
}



  // Home observer
  // if ($homeSection.length) {
  //   const homeObserver = new IntersectionObserver(
  //     (entries) => {
  //       entries.forEach(entry => {
  //         if (entry.isIntersecting) {
  //           $navigator.removeClass('visible');
  //           $pageBody.removeClass('shrinked');
  //           $intro.removeClass('hidden shrinking expanded').addClass('visible');
  //           $body.removeClass('no-scroll');
  //           $introContent.fadeIn();
  //           $fullContent.hide();
  //         }
  //       });
  //     },
  //     { threshold: 0.6 }
  //   );
  //   homeObserver.observe($homeSection[0]);
  // }

  // Intro observer
  // if ($homeSection.length) {
  //   const introObserver = new IntersectionObserver((entries) => {
  //     entries.forEach(entry => {
  //       if (entry.isIntersecting) {
  //         $intro.addClass('visible').removeClass('expanded');
  //         $body.removeClass('no-scroll');
  //       } else {
  //         if (!$intro.hasClass('expanded')) {
  //           $intro.removeClass('visible');
  //         }
  //       }
  //     });
  //   }, { threshold: 0.3 });
  //   introObserver.observe($homeSection[0]);
  // }

  // Continue reading
  // $continueLink.on('click', function (e) {
  //   e.preventDefault();
  //   $introContent.hide();
  //   $fullContent.fadeIn();
  //   $intro.addClass('expanded');
  //   $body.addClass('no-scroll');
  // });


$sectionLinks.on('click', function (e) {
  const targetID = $(this).attr('href');
  const $target = $(targetID);

  if (!$target.length || !['#introduce', '#intent', '#instruct'].includes(targetID)) return;

  e.preventDefault();

  $introContent.hide();
  $fullContent.fadeIn();
  $intro.addClass('expanded');
  $body.addClass('no-scroll');

  const $currentVisible = $fullContent.children('div:visible');

  if ($currentVisible[0] === $target[0]) return;

  // Slide out current section
  $currentVisible
    .css({ zIndex: 1 })
    .animate({ left: '-100%' }, 300, function () {
      $(this).hide().css({ left: 0 }); // reset
    });

  // Slide in new section
  $target
    .css({ left: '100%', display: 'block', zIndex: 2 })
    .animate({ left: '0' }, 300, function () {
      // Scroll the .introduction container to the <h3> inside new section
      const $h3 = $target.find('h3').first();
      if ($h3.length) {
        $('.introduction').animate({
          scrollTop: $h3.position().top
        }, 300);
      }
    });
});






  // Slide out intro helper
function slideOutIntro() {
  if (recentlyEnteredHome || window.innerWidth <= 768) return;

  $intro.removeClass('visible default expanded').addClass('shrinking');

  setTimeout(() => {
    if ($intro.hasClass('shrinking')) {
      $intro.removeClass('shrinking').addClass('hidden');

    $introToggleBtn.removeClass('intro-open').addClass('intro-closed');
    }
  }, 500);
}


  // Scroll to #breaths hides intro
  if ($breathsSection.length && window.innerWidth > 768) {
    const breathsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          slideOutIntro();
        }
      });
    }, { threshold: 0.5 });
    breathsObserver.observe($breathsSection[0]);
  }

  // Start-kit click hides intro
  $startKit.on('click', function (e) {
    $intro.removeClass('expanded').addClass('shrinking');
    setTimeout(() => {
      $intro.addClass('hidden');

    $introToggleBtn.removeClass('intro-open').addClass('intro-closed');

    }, 600);
    $body.removeClass('no-scroll');
  });

  // Go-home click
$goHome.on('click', function (e) {
  e.preventDefault();

  // Scroll to #home
  $('html, body').animate({
    scrollTop: $homeSection.offset().top
  }, 400, updateActiveOnScroll);

  // Reset introduction
  $intro.removeClass('expanded shrinked hidden').addClass('default');

    $introToggleBtn.addClass('intro-open').removeClass('intro-closed');

 


  $introContent.fadeIn();
  $fullContent.hide();
  $body.removeClass('no-scroll');
  updateLogo();

  // Close navigator
  // $navigator.removeClass('visible');
  $pageBody.removeClass('shrinked'); 

  // Reset tag filters
  // $filterTags.removeClass('active filtered').addClass('inactive');


 // Manually reset tag states to simulate "All" tag being selected
applyFilter('All', { scroll: false });


  // Prevent flicker on scroll
  recentlyEnteredHome = true;
  setTimeout(() => {
    recentlyEnteredHome = false;
  }, 500);
});









  // Restore on reload
  $window.on('load', () => {
    setTimeout(() => {
      const viewportHeight = window.innerHeight;
      if ($breathsSection && $breathsSection[0].getBoundingClientRect().top < viewportHeight * 0.6) {
        $navigator.addClass('visible');
        $pageBody.addClass('shrinked');
        $intro.addClass('shrinked').removeClass('expanded');
        updateLogo();
      } else if ($homeSection && $homeSection[0].getBoundingClientRect().top < viewportHeight * 0.6) {
        $navigator.removeClass('visible');
        $pageBody.removeClass('shrinked');
        $intro.removeClass('shrinked expanded').addClass('default');
        updateLogo();
      } else {
        $intro.removeClass('default').addClass('shrinked');
        updateLogo();
      }
    }, 100);
  });



  window.addEventListener('load', () => {
  // Force intersection observers to check on load
  if (homeIntroObserver) homeIntroObserver.takeRecords().forEach(entry => {
    if (entry.isIntersecting) {
      // mimic home section entry
      $navigator.removeClass('visible');
      $pageBody.removeClass('shrinked');
      $intro.removeClass('hidden shrinking expanded').addClass('visible default');

    $introToggleBtn.addClass('intro-open').removeClass('intro-closed');


      $introContent.fadeIn();
      $fullContent.hide();
      $body.removeClass('no-scroll');
      updateLogo();

      recentlyEnteredHome = true;
      setTimeout(() => {
        recentlyEnteredHome = false;
      }, 500);
    }
  });

  // You might need to manually invoke slideOutIntro() if home is NOT intersecting
  const home = document.querySelector('#home');
  const rect = home.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;

  const homeInView = rect.top < windowHeight && rect.bottom > 0;
  if (!homeInView) {
    slideOutIntro();
    updateLogo();
  }
});

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}


 


 // Helper function to toggle state


function togglePanel($button, $panel, buttonType) {
  const isOpen = $panel.hasClass('visible');

  // Reset
  $navigator.removeClass('visible');
  $intro.removeClass('visible');
  $mobileNavigatorBtn.removeClass('open');
  $mobileIntroBtn.removeClass('open');
  $body.removeClass('no-scroll');
  $sectionBody.removeClass('blurred');

  if (!isOpen) {
    $panel.addClass('visible');
    $button.addClass('open');
    $body.addClass('no-scroll');
    $sectionBody.addClass('blurred'); 
  }
}

$mobileNavigatorBtn.on('click', function () {
  togglePanel($mobileNavigatorBtn, $navigator, 'navigator');

  // if ($subLogo.hasClass("hide")) { 
  // } else { 
  //   $subLogo.toggleClass('hide');
  // }
$subLogo.addClass('hide');

   
  
});

$mobileIntroBtn.on('click', function () {
  togglePanel($mobileIntroBtn, $intro, 'intro');
  
  // if ($subLogo.hasClass("hide")) { 
  // } else { 
    $subLogo.addClass('hide');
  // }

});


 

// if ($window.innerWidth < 768)  {


//   window.addEventListener('scroll', function () { 
//     if (window.scrollY > 10) {
//       $subLogo.addClass('hide');
//     } else {
//       $subLogo.removeClass('hide');
//     }
//   });

// }  







});