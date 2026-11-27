// Replace these example contact details with your own before sharing the site.
    const CONTACT_EMAIL = "hello@example.com";
    const SOCIAL_LINKS = {
      github: "https://github.com/your-username",
      facebook: "https://facebook.com/your-profile",
      instagram: "https://instagram.com/your-username",
      twitter: "https://twitter.com/your-username"
    };

    const themeToggle = document.getElementById("theme-toggle");
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const savedTheme = localStorage.getItem("still-here-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    function setTheme(theme) {
      const isDark = theme === "dark";
      document.documentElement.dataset.theme = theme;
      themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      themeToggle.title = isDark ? "Switch to light mode" : "Switch to dark mode";
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeColor.content = isDark ? "#171916" : "#f5f3ed";
    }

    setTheme(savedTheme === "dark" || savedTheme === "light"
      ? savedTheme
      : (prefersDark ? "dark" : "light"));

    themeToggle.addEventListener("click", function () {
      const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      localStorage.setItem("still-here-theme", nextTheme);
      setTheme(nextTheme);
    });

    const photos = [
      {
        src: "photo_6061928520050478339_y.webp",
        title: "The quiet road",
        category: "Atmosphere · Monochrome",
        description: "A lone figure disappears into the fog. I was drawn to the way the road and the trees seem to dissolve into the same soft silence.",
        technique: "I kept the frame wide and let the dark foreground hold the eye, leaving the pale mist to do the storytelling."
      },
      {
        src: "photo_6061928520050478344_y.webp",
        title: "Waiting in the rain",
        category: "On the way · Street",
        description: "A station platform after the rain, where the empty tracks lead straight into a warm haze. The small figures make the scale feel almost cinematic.",
        technique: "The strong roofline and converging tracks create a natural frame; the reflected light brings a little warmth into the grey day."
      },
      {
        src: "photo_6061928520050478346_w.webp",
        title: "A pair of bright eyes",
        category: "Wildlife · Color",
        description: "Two parrots, perfectly still for a moment. Their vivid feathers felt even brighter against all that shadow.",
        technique: "I focused on the birds and let the background fall away, keeping the pair close together in the frame."
      },
      {
        src: "photo_6061928520050478347_w.webp",
        title: "Between rides",
        category: "After hours · Portrait",
        description: "A quiet silhouette beneath the geometry of a Ferris wheel. The person looking up gives the scene its sense of scale and wonder.",
        technique: "Shooting into the bright sky turned the crowd into a silhouette and let the green lights draw their own lines."
      },
      {
        src: "photo_6061928520050478348_y.webp",
        title: "A floating garden",
        category: "Still water · Color",
        description: "A flower-filled boat rests on gold-colored water. I loved the contrast between the bright blooms and their soft, wavering reflection.",
        technique: "A simple, centered composition gives the boat room to float; the still water doubles the color without competing with it."
      },
      {
        src: "photo_6061928520050478349_w.webp",
        title: "The way through",
        category: "In flight · Monochrome",
        description: "A small flock crosses the open space between two buildings. For a second, the everyday city felt wide open.",
        technique: "The buildings make a natural frame around the birds; the monochrome tones keep the eye on their movement."
      },
      {
        src: "IMG_20251226_114737_994.webp",
        title: "December frame",
        category: "Recent · Color",
        description: "A moment held from December, preserved in light and color.",
        technique: "The photograph is presented with its natural framing and original palette."
      },
      {
        src: "IMG_20260205_202954 (3).webp",
        title: "After sunset",
        category: "Recent · Evening",
        description: "A quiet frame from the end of the day.",
        technique: "Natural tones and composition guide the viewer through the scene."
      },
      {
        src: "IMG_20260309_210106.webp",
        title: "Night passage",
        category: "Recent · After hours",
        description: "A moment from an evening journey.",
        technique: "The original view is kept so the light and setting remain part of the story."
      },
      {
        src: "IMG_20260309_210317.webp",
        title: "Between hours",
        category: "Recent · Street",
        description: "A small detail noticed while the day was turning into night.",
        technique: "The composition lets the subject and its surroundings share the frame."
      },
      {
        src: "IMG_20260309_210639.webp",
        title: "Evening study",
        category: "Recent · Night",
        description: "A visual note from a later hour.",
        technique: "The image is shown in full with its original colors and balance."
      },
      {
        src: "IMG_20260514_145854.webp",
        title: "Afternoon light",
        category: "Recent · Daylight",
        description: "A frame shaped by afternoon light.",
        technique: "The natural perspective keeps the eye moving through the photograph."
      },
      {
        src: "IMG_20260516_164336.webp",
        title: "Late afternoon",
        category: "Recent · Color",
        description: "A pause in the middle of a busy day.",
        technique: "Original framing preserves the relationship between subject and place."
      },
      {
        src: "IMG_20260516_233026.webp",
        title: "Late night",
        category: "Recent · Night",
        description: "A glimpse captured after the evening crowd fades.",
        technique: "The full frame keeps the available light and atmosphere intact."
      },
      {
        src: "IMG_20260520_200544.webp",
        title: "A quiet evening",
        category: "Recent · Atmosphere",
        description: "An open moment from the end of a spring day.",
        technique: "The photograph is presented without changing its original composition."
      },
      {
        src: "IMG_20260523_021101.webp",
        title: "Before dawn",
        category: "Recent · Night",
        description: "A scene found in the last quiet stretch before morning.",
        technique: "The natural balance of light and shadow carries the frame."
      },
      {
        src: "IMG_20260611_152640.webp",
        title: "Afternoon story",
        category: "Recent · Daylight",
        description: "An afternoon moment held close.",
        technique: "The original subject placement and horizon remain part of the story."
      },
      {
        src: "IMG_20260611_161130 (3).webp",
        title: "Passing detail",
        category: "Recent · Observation",
        description: "A detail noticed for just a moment.",
        technique: "The frame gives the subject enough room to breathe."
      },
      {
        src: "IMG_20260611_184153.webp",
        title: "June in motion",
        category: "Recent · Evening",
        description: "A moment from a June evening.",
        technique: "Natural perspective and tone preserve the original scene."
      },
      {
        src: "IMG_20260612_121753.webp",
        title: "Midday light",
        category: "Recent · Daylight",
        description: "A photograph shaped by the clear light of midday.",
        technique: "The full composition keeps every part of the scene in conversation."
      },
      {
        src: "IMG_20260627_200640.webp",
        title: "Summer evening",
        category: "Recent · Atmosphere",
        description: "The warm feeling of a long summer evening.",
        technique: "The original frame preserves the scene's scale and mood."
      },
      {
        src: "IMG_20260812_044129.webp",
        title: "Before morning",
        category: "Recent · Dawn",
        description: "A quiet view from the edge of morning.",
        technique: "The natural values are kept intact for a truthful sense of the hour."
      },
      {
        src: "IMG_20260926_180938.webp",
        title: "September glow",
        category: "Recent · Evening",
        description: "An evening scene carrying the soft warmth of late summer.",
        technique: "The image is displayed full-frame to retain its original rhythm."
      },
      {
        src: "IMG_20261116_174537.webp",
        title: "November path",
        category: "Recent · Atmosphere",
        description: "A November moment with the season written into the frame.",
        technique: "Original light and perspective lead the eye through the photograph."
      },
      {
        src: "IMG_20261128_022542.webp",
        title: "November night",
        category: "Recent · Night",
        description: "A late-night frame with a small story hidden in the quiet.",
        technique: "The full image retains the contrast and details of the night."
      }
    ];

    const gallery = document.getElementById("gallery");
    photos.slice(6).forEach(function (photo, offset) {
      const index = offset + 6;
      const card = document.createElement("button");
      card.className = "photo-card";
      card.type = "button";
      card.dataset.photo = String(index);
      card.setAttribute("aria-label", "View " + photo.title);

      const image = document.createElement("img");
      image.src = photo.src;
      image.alt = photo.title;
      image.loading = "lazy";

      const label = document.createElement("span");
      label.className = "card-label";
      label.innerHTML =
        '<span class="card-title"></span><span class="card-category"></span>';
      label.querySelector(".card-title").textContent = photo.title;
      label.querySelector(".card-category").textContent =
        photo.category.split("·")[0].trim();

      card.appendChild(image);
      card.appendChild(label);
      gallery.appendChild(card);
    });

    const viewer = document.getElementById("viewer");
    const viewerImage = document.getElementById("viewer-image");
    const viewerImageWrap = document.querySelector(".viewer-image-wrap");
    const viewerTitle = document.getElementById("viewer-title");
    const viewerCategory = document.getElementById("viewer-category");
    const viewerDescription = document.getElementById("viewer-description");
    const viewerTechnique = document.getElementById("viewer-technique");
    const viewerIndex = document.getElementById("viewer-index");
    const zoomButton = document.getElementById("zoom-button");
    let activePhoto = 0;
    let previouslyFocused = null;

    function showPhoto(index) {
      activePhoto = (index + photos.length) % photos.length;
      const photo = photos[activePhoto];
      viewerImage.src = photo.src;
      viewerImage.alt = photo.title;
      viewerTitle.textContent = photo.title;
      viewerCategory.textContent = photo.category;
      viewerDescription.textContent = photo.description;
      viewerTechnique.textContent = photo.technique;
      viewerIndex.textContent = String(activePhoto + 1).padStart(2, "0") + " / " + String(photos.length).padStart(2, "0");
      viewerImage.classList.remove("is-zoomed");
      viewerImage.style.width = "";
      viewerImage.style.height = "";
      viewerImageWrap.classList.remove("is-zoomed");
      zoomButton.textContent = "+";
      zoomButton.setAttribute("aria-label", "Zoom in");
    }

    function openViewer(index) {
      previouslyFocused = document.activeElement;
      showPhoto(index);
      viewer.classList.add("is-open");
      viewer.setAttribute("aria-hidden", "false");
      document.body.classList.add("viewer-open");
      document.getElementById("viewer-close").focus();
    }

    function closeViewer() {
      viewer.classList.remove("is-open");
      viewer.setAttribute("aria-hidden", "true");
      document.body.classList.remove("viewer-open");
      if (previouslyFocused) previouslyFocused.focus();
    }

    document.querySelectorAll(".photo-card").forEach(function (card) {
      card.addEventListener("click", function () {
        openViewer(Number(card.dataset.photo));
      });
    });

    document.getElementById("viewer-close").addEventListener("click", closeViewer);
    document.getElementById("viewer-previous").addEventListener("click", function () {
      showPhoto(activePhoto - 1);
    });
    document.getElementById("viewer-next").addEventListener("click", function () {
      showPhoto(activePhoto + 1);
    });

    function toggleZoom() {
      const zoomed = viewerImage.classList.contains("is-zoomed");
      if (zoomed) {
        viewerImage.classList.remove("is-zoomed");
        viewerImageWrap.classList.remove("is-zoomed");
        viewerImage.style.width = "";
        viewerImage.style.height = "";
        viewerImageWrap.scrollTo({ left: 0, top: 0, behavior: "smooth" });
      } else {
        const fitWidth = viewerImage.getBoundingClientRect().width;
        const fitHeight = viewerImage.getBoundingClientRect().height;
        viewerImage.style.width = (fitWidth * 1.6) + "px";
        viewerImage.style.height = (fitHeight * 1.6) + "px";
        viewerImage.classList.add("is-zoomed");
        viewerImageWrap.classList.add("is-zoomed");
        viewerImageWrap.scrollLeft = (viewerImageWrap.scrollWidth - viewerImageWrap.clientWidth) / 2;
        viewerImageWrap.scrollTop = (viewerImageWrap.scrollHeight - viewerImageWrap.clientHeight) / 2;
      }

      const isZoomed = !zoomed;
      zoomButton.textContent = isZoomed ? "−" : "+";
      zoomButton.setAttribute("aria-label", isZoomed ? "Zoom out" : "Zoom in");
    }

    zoomButton.addEventListener("click", toggleZoom);
    viewerImage.addEventListener("click", toggleZoom);
    viewer.addEventListener("click", function (event) {
      if (event.target === viewer) closeViewer();
    });

    document.addEventListener("keydown", function (event) {
      if (!viewer.classList.contains("is-open")) return;
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowLeft") showPhoto(activePhoto - 1);
      if (event.key === "ArrowRight") showPhoto(activePhoto + 1);
    });

    let touchStartX = 0;
    let touchStartY = 0;

    viewer.addEventListener("touchstart", function (event) {
      if (!event.changedTouches.length) return;
      touchStartX = event.changedTouches[0].clientX;
      touchStartY = event.changedTouches[0].clientY;
    }, { passive: true });

    viewer.addEventListener("touchend", function (event) {
      if (!event.changedTouches.length) return;
      if (viewerImage.classList.contains("is-zoomed")) return;
      const deltaX = event.changedTouches[0].clientX - touchStartX;
      const deltaY = event.changedTouches[0].clientY - touchStartY;
      if (Math.abs(deltaX) < 45 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;
      showPhoto(activePhoto + (deltaX < 0 ? 1 : -1));
    }, { passive: true });

    document.getElementById("contact-form").addEventListener("submit", function (event) {
      event.preventDefault();
      const form = event.currentTarget;
      const formData = new FormData(form);
      const subject = "Photography booking enquiry from " + formData.get("name");
      const body = "Name: " + formData.get("name") + "\nEmail: " + formData.get("email") + "\n\n" + formData.get("message");
      window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });

    document.querySelectorAll("[data-social]").forEach(function (link) {
      const platform = link.dataset.social;
      if (SOCIAL_LINKS[platform]) link.href = SOCIAL_LINKS[platform];
    });

    document.getElementById("year").textContent = new Date().getFullYear();
