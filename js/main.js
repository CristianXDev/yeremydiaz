document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('mainNavbar');
  const themeToggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const menuIcon = document.getElementById('menuIcon');
  const navDrawer = document.getElementById('navDrawer');
  const navBackdrop = document.getElementById('navBackdrop');
  const drawerLinks = document.querySelectorAll('.nav-drawer-link');

  // 1. Control de transparencia / fondo degradado en la Navbar al hacer scroll
  const handleNavbarScroll = () => {
    if (window.scrollY > 25) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  // 2. Cambio de modo claro / oscuro
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }

  // 3. Abrir / Cerrar menú desplegable de navegación
  const openMenu = () => {
    navDrawer.classList.add('open');
    navBackdrop.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
    navDrawer.setAttribute('aria-hidden', 'false');
    if (menuIcon) menuIcon.className = 'bx bx-x';
  };

  const closeMenu = () => {
    navDrawer.classList.remove('open');
    navBackdrop.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    navDrawer.setAttribute('aria-hidden', 'true');
    if (menuIcon) menuIcon.className = 'bx bx-menu-alt-left';
  };

  if (menuToggle && navDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navDrawer.classList.contains('open');
      isOpen ? closeMenu() : openMenu();
    });

    if (navBackdrop) {
      navBackdrop.addEventListener('click', closeMenu);
    }

    drawerLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navDrawer.classList.contains('open')) {
        closeMenu();
      }
    });
  }

  // 4. Autocompletar servicio seleccionado en el formulario de contacto
  const serviceItems = document.querySelectorAll('.pricing-item[data-service]');
  const messageInput = document.getElementById('contactMessage');

  serviceItems.forEach((item) => {
    item.addEventListener('click', () => {
      const selectedService = item.getAttribute('data-service');
      if (messageInput && selectedService) {
        messageInput.value = `Hola, estoy interesado en: ${selectedService}. `;
        messageInput.focus();
      }
    });
  });


  // 6. Controles del video vertical (Play/Pause y Mute/Unmute)
  const verticalVideo = document.getElementById('latestVerticalVideo');
  const toggleVideoPlay = document.getElementById('toggleVideoPlay');
  const videoPlayIcon = document.getElementById('videoPlayIcon');
  const toggleVideoMute = document.getElementById('toggleVideoMute');
  const videoMuteIcon = document.getElementById('videoMuteIcon');

  if (verticalVideo && toggleVideoPlay && videoPlayIcon) {
    toggleVideoPlay.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (verticalVideo.paused) {
        verticalVideo.play();
        videoPlayIcon.className = 'bx bx-pause';
      } else {
        verticalVideo.pause();
        videoPlayIcon.className = 'bx bx-play';
      }
    });
  }

  if (verticalVideo && toggleVideoMute && videoMuteIcon) {
    toggleVideoMute.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      verticalVideo.muted = !verticalVideo.muted;
      videoMuteIcon.className = verticalVideo.muted ? 'bx bx-volume-mute' : 'bx bx-volume-full';
    });
  }
});