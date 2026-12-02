// function getYouTubeEmbedUrl(url) {
//   if (!url) return '';
//   const regExp =
//     /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/;
//   const match = url.trim().match(regExp);
//   return match ? `https://www.youtube.com/embed/${match[1]}?enablejsapi=1` : '';
// }

// (async function initAboutSection() {
//   const aboutSection = document.querySelector('.about');
//   const videoSliderContainer = document.getElementById('about-video-slider');
//   const textEl = document.getElementById('about-text');
//   const sliderContainer = document.querySelector('.about-slider');

//   if (!aboutSection) return;

//   const sheetApiUrl =
//     'https://script.google.com/macros/s/AKfycbz6HRX3T88PGyl9mqBhTzElrcfVh-tEKD0a4eTZZmvZzfHfJkSOqhWiFaEQ9dTTzFbMfA/exec?sheet=AboutUs';
//   const cacheKey = 'recovery_college_about_us_cache';

//   // Helper function to render the data into the DOM
//   function renderContent(data) {
//     console.log('[AboutUs] Rendering data object:', data);

//     // 1. Collect dynamic YouTube video keys & handle Custom Video Slider
//     const videoUrls = [];
//     Object.keys(data).forEach(key => {
//       if (
//         (key === 'youtube_link' || key.startsWith('youtube_link_')) &&
//         data[key]
//       ) {
//         videoUrls.push(data[key]);
//       }
//     });

//     console.log('[AboutUs] Extracted video URLs:', videoUrls);

//     const track = document.getElementById('custom-video-track');
//     if (videoSliderContainer && track && videoUrls.length > 0) {
//       videoSliderContainer.style.display = 'block';

//       track.innerHTML = videoUrls
//         .map((url, index) => {
//           const embedUrl = getYouTubeEmbedUrl(url);
//           console.log(
//             `[AboutUs] Video index ${index}: raw URL="${url}" -> embed URL="${embedUrl}"`
//           );
//           if (!embedUrl) return '';
//           return `
//           <div class="custom-video-slide ${index === 0 ? 'active' : ''}" data-index="${index}">
//             <div class="about-video-wrapper">
//               <iframe src="${embedUrl}" title="Recovery College South East Video ${index + 1} of ${videoUrls.length}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
//             </div>
//           </div>
//         `;
//         })
//         .join('');

//       // Setup lightweight custom controls
//       const prevBtn = videoSliderContainer.querySelector(
//         '.video-swiper-button-prev'
//       );
//       const nextBtn = videoSliderContainer.querySelector(
//         '.video-swiper-button-next'
//       );

//       if (prevBtn && nextBtn) {
//         let currentIndex = 0;
//         const slides = track.querySelectorAll('.custom-video-slide');

//         function goToSlide(newIndex) {
//           const activeSlide = track.querySelector('.custom-video-slide.active');
//           if (activeSlide) {
//             const iframe = activeSlide.querySelector('iframe');
//             if (iframe && iframe.contentWindow) {
//               iframe.contentWindow.postMessage(
//                 JSON.stringify({
//                   event: 'command',
//                   func: 'pauseVideo',
//                   args: [],
//                 }),
//                 '*'
//               );
//             }
//             activeSlide.classList.remove('active');
//           }

//           if (newIndex < 0) {
//             currentIndex = slides.length - 1;
//           } else if (newIndex >= slides.length) {
//             currentIndex = 0;
//           } else {
//             currentIndex = newIndex;
//           }

//           slides[currentIndex].classList.add('active');
//         }

//         const newNext = nextBtn.cloneNode(true);
//         const newPrev = prevBtn.cloneNode(true);
//         nextBtn.parentNode.replaceChild(newNext, nextBtn);
//         prevBtn.parentNode.replaceChild(newPrev, prevBtn);

//         newNext.addEventListener('click', () => goToSlide(currentIndex + 1));
//         newPrev.addEventListener('click', () => goToSlide(currentIndex - 1));
//       }
//     } else {
//       console.warn(
//         '[AboutUs] Video container, track missing, or zero video URLs found!'
//       );
//     }

//     // 2. Populate and show Text Paragraph if available
//     if (textEl && data['description_text']) {
//       textEl.style.display = 'block';
//       textEl.textContent = data['description_text'];
//     }

//     // 3. Collect dynamic photo keys & handle Photo Swiper
//     const photoUrls = [];
//     Object.keys(data).forEach(key => {
//       if (key.startsWith('photo_') && data[key]) {
//         photoUrls.push(data[key]);
//       }
//     });

//     const sliderWrapper = document.getElementById('about-slider-wrapper');
//     if (sliderWrapper && sliderContainer && photoUrls.length > 0) {
//       sliderContainer.style.display = 'block';
//       sliderWrapper.innerHTML = photoUrls
//         .map(
//           (url, index) => `
//         <div class="swiper-slide">
//           <img src="${url}" alt="Recovery College community photo ${index + 1} of ${photoUrls.length}">
//         </div>
//       `
//         )
//         .join('');

//       if (!sliderContainer.swiper) {
//         new Swiper(sliderContainer, {
//           loop: true,
//           slidesPerView: 1,
//           spaceBetween: 0,
//           navigation: {
//             nextEl: '.photo-swiper-button-next',
//             prevEl: '.photo-swiper-button-prev',
//           },
//           observer: true,
//           observeParents: true,
//         });
//       } else {
//         sliderContainer.swiper.update();
//       }
//     }
//   }

//   // Check if we have cached data to display *instantly*
//   const cachedData = localStorage.getItem(cacheKey);
//   let hasDisplayedCache = false;

//   let loaderWrapper = document.createElement('div');
//   loaderWrapper.className = 'about-loader-wrapper';
//   loaderWrapper.innerHTML = `
//     <div class="news-spinner-container">
//       <div class="news-spinner"></div>
//     </div>
//   `;

//   if (cachedData) {
//     try {
//       const parsedCache = JSON.parse(cachedData);
//       console.log('[AboutUs] Loaded data from localStorage cache.');
//       renderContent(parsedCache);
//       hasDisplayedCache = true;
//     } catch (e) {
//       console.error('Failed to parse About Us cache:', e);
//     }
//   }

//   if (!hasDisplayedCache) {
//     if (videoSliderContainer) videoSliderContainer.style.display = 'none';
//     if (textEl) textEl.style.display = 'none';
//     if (sliderContainer) sliderContainer.style.display = 'none';
//     aboutSection.appendChild(loaderWrapper);
//   }

//   try {
//     console.log('[AboutUs] Fetching fresh data from Apps Script...');
//     const response = await fetch(sheetApiUrl);
//     const rows = await response.json();
//     console.log('[AboutUs] Raw rows received from sheet:', rows);

//     const data = {};
//     rows.forEach(row => {
//       if (row.Key && row.Value) {
//         const cleanKey = String(row.Key)
//           .toLowerCase()
//           .replace(/[\s\r\n]+/g, '');
//         const cleanVal = String(row.Value).trim();
//         data[cleanKey] = cleanVal;
//       }
//     });

//     console.log('[AboutUs] Processed data map:', data);

//     localStorage.setItem(cacheKey, JSON.stringify(data));

//     if (!hasDisplayedCache) {
//       loaderWrapper.remove();
//     }

//     renderContent(data);
//   } catch (error) {
//     console.error('Failed to load fresh About Us content:', error);
//     if (!hasDisplayedCache) {
//       loaderWrapper.innerHTML =
//         '<p class="news-error">Could not load About Us section.</p>';
//     }
//   }
// })();
function getYouTubeEmbedUrl(url) {
  if (!url) return '';
  const regExp =
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/;
  const match = url.trim().match(regExp);
  return match ? `https://www.youtube.com/embed/${match[1]}?enablejsapi=1` : '';
}

function getBaseClassName(element) {
  if (!element || !element.classList || element.classList.length === 0) {
    return 'about-text';
  }
  // Ignore utility/state classes if present, otherwise use the first class
  const ignored = new Set(['active', 'visible', 'hidden', 'loaded']);
  for (const cls of element.classList) {
    if (!ignored.has(cls)) {
      return cls;
    }
  }
  return 'about-text';
}

function formatAboutHtml(rawHtml, baseClass = 'about-text') {
  if (!rawHtml) return '';

  const paragraphClass = `${baseClass}-paragraph`;
  const listClass = `${baseClass}-list`;
  const listItemClass = `${baseClass}-list-item`;

  // Cascading contact list classes matching your footer structure
  const contactListClass = `${listClass} ${listClass}-contacts`;
  const contactItemClass = `${listItemClass} ${listClass}-contacts-item`;
  const contactLinkClass = `${listClass}-contacts-item-link`;

  const lines = rawHtml.split(/<br\s*\/?>/i);
  const output = [];
  let listType = null; // null | 'bullets' | 'contacts'

  const closeList = () => {
    if (listType) {
      output.push('</ul>');
      listType = null;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line === '<strong></strong>') continue;

    // Strip tags temporarily to detect plain "Email:" or "Phone:" lines cleanly
    const plainText = line.replace(/<[^>]+>/g, '').trim();
    const emailMatch = plainText.match(/^Email:\s*([^\s]+@[^\s]+)$/i);
    const phoneMatch = plainText.match(/^Phone:\s*([+\d\s()-]+)$/i);

    const bulletMatch = line.match(
      /^(?:<strong>\s*)?(?:•|-|–|—)\s*(?:<\/strong>\s*)?(.+)$/i
    );

    if (emailMatch) {
      if (listType !== 'contacts') {
        closeList();
        output.push(`<ul class="${contactListClass}">`);
        listType = 'contacts';
      }
      const email = emailMatch[1].trim();
      output.push(
        `<li class="${contactItemClass}">Email: <a class="${contactLinkClass}" href="mailto:${email}">${email}</a></li>`
      );
    } else if (phoneMatch) {
      if (listType !== 'contacts') {
        closeList();
        output.push(`<ul class="${contactListClass}">`);
        listType = 'contacts';
      }
      const displayPhone = phoneMatch[1].trim();
      const dialPhone = displayPhone.replace(/[^\d+]/g, '');
      output.push(
        `<li class="${contactItemClass}">Phone: <a class="${contactLinkClass}" href="tel:${dialPhone}">${displayPhone}</a></li>`
      );
    } else if (bulletMatch) {
      if (listType !== 'bullets') {
        closeList();
        output.push(`<ul class="${listClass}">`);
        listType = 'bullets';
      }

      let itemContent = bulletMatch[1].trim();

      if (
        /^<strong>/i.test(line) &&
        !/^<strong>/i.test(itemContent) &&
        /<\/strong>/i.test(itemContent)
      ) {
        itemContent = `<strong>${itemContent}`;
      }

      output.push(`<li class="${listItemClass}">${itemContent}</li>`);
    } else {
      closeList();
      output.push(`<p class="${paragraphClass}">${line}</p>`);
    }
  }

  closeList();
  return output.join('');
}

(async function initAboutSection() {
  const aboutSection = document.querySelector('.about');
  const videoSliderContainer = document.getElementById('about-video-slider');
  const textEl = document.getElementById('about-text');
  const sliderContainer = document.querySelector('.about-slider');

  if (!aboutSection) return;

  const sheetApiUrl =
    'https://script.google.com/macros/s/AKfycbzn1j7tWImaHdYbjYwzmT1R2UHOLnBlhABqtluVAE594Acn_BCaedlw9sGPe0gDkxPISg/exec?sheet=AboutUs';
  const cacheKey = 'recovery_college_about_us_cache';

  function renderContent(data) {
    // 1. Collect dynamic YouTube video keys & handle Custom Video Slider
    const videoUrls = [];
    Object.keys(data).forEach(key => {
      if (
        (key === 'youtube_link' || key.startsWith('youtube_link_')) &&
        data[key]
      ) {
        videoUrls.push(data[key]);
      }
    });

    const track = document.getElementById('custom-video-track');
    if (videoSliderContainer && track && videoUrls.length > 0) {
      videoSliderContainer.style.display = 'block';

      track.innerHTML = videoUrls
        .map((url, index) => {
          const embedUrl = getYouTubeEmbedUrl(url);
          if (!embedUrl) return '';
          return `
          <div class="custom-video-slide ${index === 0 ? 'active' : ''}" data-index="${index}">
            <div class="about-video-wrapper">
              <iframe src="${embedUrl}" title="Recovery College South East Video ${index + 1} of ${videoUrls.length}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>
          </div>
        `;
        })
        .join('');

      const prevBtn = videoSliderContainer.querySelector(
        '.video-swiper-button-prev'
      );
      const nextBtn = videoSliderContainer.querySelector(
        '.video-swiper-button-next'
      );

      if (prevBtn && nextBtn) {
        let currentIndex = 0;
        const slides = track.querySelectorAll('.custom-video-slide');

        function goToSlide(newIndex) {
          const activeSlide = track.querySelector('.custom-video-slide.active');
          if (activeSlide) {
            const iframe = activeSlide.querySelector('iframe');
            if (iframe && iframe.contentWindow) {
              iframe.contentWindow.postMessage(
                JSON.stringify({
                  event: 'command',
                  func: 'pauseVideo',
                  args: [],
                }),
                '*'
              );
            }
            activeSlide.classList.remove('active');
          }

          if (newIndex < 0) {
            currentIndex = slides.length - 1;
          } else if (newIndex >= slides.length) {
            currentIndex = 0;
          } else {
            currentIndex = newIndex;
          }

          slides[currentIndex].classList.add('active');
        }

        const newNext = nextBtn.cloneNode(true);
        const newPrev = prevBtn.cloneNode(true);
        nextBtn.parentNode.replaceChild(newNext, nextBtn);
        prevBtn.parentNode.replaceChild(newPrev, prevBtn);

        newNext.addEventListener('click', () => goToSlide(currentIndex + 1));
        newPrev.addEventListener('click', () => goToSlide(currentIndex - 1));
      }
    } else {
      console.warn(
        '[AboutUs] Video container, track missing, or zero video URLs found!'
      );
    }

    // 2. Populate and show Text Container if available
    if (textEl && data['description_text']) {
      const baseClass = getBaseClassName(textEl);
      textEl.style.display = 'block';
      textEl.innerHTML = formatAboutHtml(data['description_text'], baseClass);
    }

    // 3. Collect dynamic photo keys & handle Photo Swiper
    const photoUrls = [];
    Object.keys(data).forEach(key => {
      if (key.startsWith('photo_') && data[key]) {
        photoUrls.push(data[key]);
      }
    });

    const sliderWrapper = document.getElementById('about-slider-wrapper');
    if (sliderWrapper && sliderContainer && photoUrls.length > 0) {
      sliderContainer.style.display = 'block';
      sliderWrapper.innerHTML = photoUrls
        .map(
          (url, index) => `
        <div class="swiper-slide">
          <img src="${url}" alt="Recovery College community photo ${index + 1} of ${photoUrls.length}">
        </div>
      `
        )
        .join('');

      if (!sliderContainer.swiper) {
        new Swiper(sliderContainer, {
          loop: true,
          slidesPerView: 1,
          spaceBetween: 0,
          navigation: {
            nextEl: '.photo-swiper-button-next',
            prevEl: '.photo-swiper-button-prev',
          },
          observer: true,
          observeParents: true,
        });
      } else {
        sliderContainer.swiper.update();
      }
    }
  }

  const cachedData = localStorage.getItem(cacheKey);
  let hasDisplayedCache = false;

  let loaderWrapper = document.createElement('div');
  loaderWrapper.className = 'about-loader-wrapper';
  loaderWrapper.innerHTML = `
    <div class="news-spinner-container">
      <div class="news-spinner"></div>
    </div>
  `;

  if (cachedData) {
    try {
      const parsedCache = JSON.parse(cachedData);
      renderContent(parsedCache);
      hasDisplayedCache = true;
    } catch (e) {
      console.error('Failed to parse About Us cache:', e);
    }
  }

  if (!hasDisplayedCache) {
    if (videoSliderContainer) videoSliderContainer.style.display = 'none';
    if (textEl) textEl.style.display = 'none';
    if (sliderContainer) sliderContainer.style.display = 'none';
    aboutSection.appendChild(loaderWrapper);
  }

  try {
    const response = await fetch(sheetApiUrl);
    const rows = await response.json();

    const data = {};
    rows.forEach(row => {
      if (row.Key && row.Value) {
        const cleanKey = String(row.Key)
          .toLowerCase()
          .replace(/[\s\r\n]+/g, '');
        const cleanVal = String(row.Value).trim();
        data[cleanKey] = cleanVal;
      }
    });

    localStorage.setItem(cacheKey, JSON.stringify(data));

    if (!hasDisplayedCache) {
      loaderWrapper.remove();
    }

    renderContent(data);
  } catch (error) {
    console.error('Failed to load fresh About Us content:', error);
    if (!hasDisplayedCache) {
      loaderWrapper.innerHTML =
        '<p class="news-error">Could not load About Us section.</p>';
    }
  }
})();
