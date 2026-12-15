'use strict';

const techToggles = document.querySelectorAll('.tech__toggle');

techToggles.forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';

    techToggles.forEach((item) => item.setAttribute('aria-expanded', 'false'));
    toggle.setAttribute('aria-expanded', String(!isOpen));
  });
});

const menu = document.getElementById('menu');

if (menu) {
  const screens = menu.querySelectorAll('[data-screen]');
  const burger = document.querySelector('.header__burger');
  const langButton = document.querySelector('.header__lang');

  const showScreen = (name) => {
    screens.forEach((screen) => {
      screen.hidden = screen.dataset.screen !== name;
    });
  };

  const focusScreen = (name) => {
    const control = menu.querySelector(
      `[data-screen="${name}"] button, [data-screen="${name}"] a`,
    );

    if (control) {
      control.focus();
    }
  };

  const openMenu = (name) => {
    const wasOpen = menu.open;

    showScreen(name);

    if (wasOpen) {
      focusScreen(name);
    } else {
      menu.showModal();
    }

    if (burger) {
      burger.setAttribute('aria-expanded', 'true');
    }
  };

  document.querySelectorAll('[data-menu-open]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openMenu(trigger.dataset.menuOpen);
    });
  });

  document.querySelectorAll('[data-menu-close]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      menu.close();
    });
  });

  menu.addEventListener('click', (event) => {
    const { left, right, top, bottom } = menu.getBoundingClientRect();
    const isOutside =
       event.clientX < left ||
       event.clientX > right ||
       event.clientY < top ||
       event.clientY > bottom ;

       if (isOutside) {
        menu.close();
       };
  });

  menu.addEventListener('close', () => {
    showScreen('main');

    if (burger) {
      burger.setAttribute('aria-expanded', 'false');
    }
  });

  const languageButtons = menu.querySelectorAll('[data-code]');

  languageButtons.forEach((button) => {
    button.addEventListener('click', () => {
      languageButtons.forEach((item) => item.removeAttribute('aria-current'));
      button.setAttribute('aria-current', 'true');

      if (langButton) {
        langButton.textContent = button.dataset.code;
      }

      menu.close();
    });
  });

  menu.querySelectorAll('a[href="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
    });
  });
}

const videoDialog = document.getElementById('video');

if (videoDialog) {
  const frame = videoDialog. querySelector('.video__frame');

  document.querySelectorAll('[data-video-open]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      frame.src = videoDialog.dataset.src;
      videoDialog.showModal();
    });
  });

  document.querySelectorAll('[data-video-close]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      videoDialog.close();
    });
  });

  videoDialog.addEventListener('click', (event) => {
    const { left, right, top, bottom } = videoDialog.getBoundingClientRect();
    const isOutside =
    event.clientX < left ||
    event.clientX > right ||
    event.clientY < top ||
    event.clientY > bottom;

    if (isOutside) {
      videoDialog.close();
    }
  });

  videoDialog.addEventListener('close', () => {
    frame.src = 'about:blank';
  })

}
