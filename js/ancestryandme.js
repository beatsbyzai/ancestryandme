 
$(document).ready(function () {

  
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
  let suppressAllTagScroll = false;
  let allFilterTriggeredFromHeader = false;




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
const observerQ = new MutationObserver(updateQuestionCount);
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



  
function animateBlob(blobId, pathList) {
  const blob = document.querySelector(`#${blobId}`);
  let i = 0;
  function next() {
    anime({
      targets: blob,
      d: [{ value: pathList[i] }],
      duration: 4000,
      easing: 'easeInOutSine',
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
    $blobContainer.addClass('hide');

    
    
 

  } else {
    $subLogo.removeClass('hide'); 
    // $blobContainer.removeClass('hide');

   if ( window.innerWidth > 768) {
    $blobContainer.removeClass('hide');
  }


  }
}

// Run on scroll and page load
$(window).on('scroll', checkSubLogoVisibility);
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
    // $blobContainer.removeClass('hide');
     
  }


  if (window.innerWidth > 768) {

  $body.toggleClass('navigator-open', isNavigatorOpen);


  if ($navigator.hasClass('visible')) {
    $subLogo.addClass('hide');
    $blobContainer.addClass('hide');


    $navigator.on('scroll.logoHide', () => {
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
    // $blobContainer.removeClass('hide');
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

  function getTopicKey(text) {
    return text.trim().split(' ')[0];
  }

  function updateNavNumberStates(currentId) {
    $navNumbers.removeClass('active');
    $navNumbers.each(function () {
      if ($(this).text().trim() === currentId) {
        $(this).addClass('active');
      }
    });
  }

  function updateTopicFilteredClass(currentId) {
    $filterTags.removeClass('filtered');

    const $currentPage = $('#' + currentId);
    if ($currentPage.length) {
      const pageClasses = $currentPage.attr('class').split(' ');
      const topicClass = pageClasses.find(cls => cls !== 'page');

      if (topicClass) {
        $filterTags.each(function () {
          const tagKey = getTopicKey($(this).text());
          if (tagKey === topicClass) {
            $(this).addClass('filtered');
          }
        });
      }
    }
  }

  function updateActiveOnScroll() {
    let currentId = null;
    const scrollTop = $window.scrollTop();
    const windowHeight = $window.height();

    $('.page:visible').each(function () {
      const offsetTop = $(this).offset().top;
      if (scrollTop >= offsetTop - windowHeight / 2) {
        currentId = $(this).attr('id');
      }
    });

    if (currentId) {
      updateNavNumberStates(currentId);

      const $activeFilter = $filterTags.filter('.active');
      const isAll = getTopicKey($activeFilter.text()) === 'All';

      if (isAll) {
        updateTopicFilteredClass(currentId);
      }
    }
  }

  $window.on('scroll', updateActiveOnScroll);

  // Click to jump to question number
  $navNumbers.on('click', function (e) {
    e.preventDefault();
    const targetId = $(this).text().trim();
    const $target = $('#' + targetId);

    const $activeFilter = $filterTags.filter('.active');
    const activeTopicKey = getTopicKey($activeFilter.text());
    const $targetTopicClass = $target.attr('class').split(' ').find(cls => cls !== 'page');

    if (activeTopicKey !== 'All' && $targetTopicClass !== activeTopicKey) {
      $filterTags.removeClass('active filtered').addClass('inactive');
      $filterTags.filter(function () {
        return getTopicKey($(this).text()) === 'All';
      }).addClass('active').removeClass('inactive');

      $questions.show();
      $navNumbers.removeClass('filtered unfiltered');
    }

    if ($target.length) {
      $('html, body').animate({
        scrollTop: $target.offset().top
      }, 400, updateActiveOnScroll);
    }
  });

  // Topic filter tag click
  $filterTags.on('click', function (e) {
  e.preventDefault(); // ✅ prevent any scroll caused by default browser behavior

  const selectedTopic = $(this).text().trim();
  const topicKey = getTopicKey(selectedTopic);

  if ($(this).hasClass('active')) {
    console.log('Already active filter — suppressing repeat behavior');
    return; // 🧠 avoids re-triggering logic if already active
  }

  $filterTags.removeClass('filtered active').addClass('inactive');
  $(this).addClass('active').removeClass('inactive');

  if (topicKey === 'All') {
    $questions.show();
    $navNumbers.removeClass('filtered unfiltered');

    // 🔒 prevent double scrolling
    if (!suppressAllTagScroll && !allFilterTriggeredFromHeader) {
      $('html, body').animate({
        scrollTop: $breathsSection.offset().top
      }, 400);
    }

    suppressAllTagScroll = false;
    allFilterTriggeredFromHeader = false;
 
 



      
    } else {
      $questions.hide();
      const $matchingPages = $questions.filter(function () {
        return $(this).hasClass(topicKey);
      }).show();

      $navNumbers.removeClass('filtered unfiltered');
      $navNumbers.each(function () {
        const num = $(this).text().trim();
        if ($matchingPages.filter('#' + num).length > 0) {
          $(this).addClass('filtered');
        } else {
          $(this).addClass('unfiltered');
        }
      });

      const firstVisible = $matchingPages.first();
      if (firstVisible.length) {
        $('html, body').animate({
          scrollTop: firstVisible.offset().top
        }, 400, updateActiveOnScroll);
      }
    }
  });

  // ========== Section Header Scroll & Highlight ==========

  const sectionIds = ['#exploring', '#reflecting', '#initiating', '#visualizing', '#breaths'];

  $navLinks.on('click', function () {
    const target = $($(this).data('target'));
    if (target.length) {
      $('html, body').animate({
        scrollTop: target.offset().top
      }, 500);
    }
  });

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

allFilterTriggeredFromHeader = true; // <-- set flag
  suppressAllTagScroll = true;
    
    $filterTags.each(function () {
      if (getTopicKey($(this).text()) === 'All') {
        $(this).trigger('click');
      }
    });

    setTimeout(() => {
    allFilterTriggeredFromHeader = false; // <-- reset
    suppressAllTagScroll = false;
  }, 100);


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
if ($homeSection.length && window.innerWidth > 768)  {
const homeIntroObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !suppressAllTagScroll && !allFilterTriggeredFromHeader) {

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
  $questions.show();
  $navNumbers.removeClass('filtered unfiltered');
  // $filterTags.removeClass('active filtered').addClass('inactive');


 // Manually reset tag states to simulate "All" tag being selected
$filterTags.removeClass('active inactive').addClass('inactive');
$filterTags.filter(function () {
  return $(this).text().trim().toLowerCase() === 'all';
}).removeClass('inactive').addClass('active');

$questions.show();
$navNumbers.removeClass('filtered unfiltered');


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
  homeIntroObserver.takeRecords().forEach(entry => {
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

  window.addEventListener('scroll', () => {
  console.log('Scroll triggered:', window.scrollY);
  console.log('filter click:', topicKey);
});
 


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
  
$blobContainer.addClass('hide');

  if (!isOpen) {
    $panel.addClass('visible');
    $button.addClass('open');
    $body.addClass('no-scroll');
    $sectionBody.addClass('blurred'); 

$blobContainer.addClass('hide');
  }
}

$mobileNavigatorBtn.on('click', function () {
  togglePanel($mobileNavigatorBtn, $navigator, 'navigator');

  // if ($subLogo.hasClass("hide")) { 
  // } else { 
  //   $subLogo.toggleClass('hide');
  // }
$subLogo.addClass('hide');

$blobContainer.addClass('hide');

   
  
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
