'use strict';

const techToggles = document.querySelectorAll('.tech__toggle');

techToggles.forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';

    techToggles.forEach((item) => {
      item.setAttribute('aria-expanded', 'false');
    });

    toggle.setAttribute('aria-expanded', String(!isOpen));
  });
});

const menu = document.getElementById('menu');

if (menu) {
  const screens = menu.querySelectorAll('[data-screen]');
  const burger = document.querySelector('.header__burger');
  const langButton = document.querySelector('.header__lang');

  let currentScreen = 'main';
  let previousScreen = null;

  const showScreen = (name) => {
    currentScreen = name;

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

    previousScreen = wasOpen ? currentScreen : null;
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

  document.querySelectorAll('[data-menu-back]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      menu.close();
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
      event.clientY > bottom;

    if (isOutside) {
      menu.close();
    }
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
  const frame = videoDialog.querySelector('.video__frame');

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
  });
}

const form = document.querySelector('.contact__form');

if (form) {
  const fields = form.querySelectorAll('.contact__field');
  const phoneInput = form.querySelector('[type="tel"]');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const isFieldValid = (input) => {
    const value = input.value.trim();

    if (input.required && value === '') {
      return false;
    }

    if (input.type === 'email') {
      return emailPattern.test(value);
    }

    return input.checkValidity();
  };

  const setError = (field, hasError) => {
    const input = field.querySelector('.contact__input');
    const error = field.querySelector('.contact__error');

    field.classList.toggle('contact__field--error', hasError);

    if (hasError) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }

    if (error) {
      error.hidden = !hasError;
    }
  };

  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      phoneInput.value = phoneInput.value.replace(/[^\d+\-\s()]/g, '');
    });
  }

  fields.forEach((field) => {
    const input = field.querySelector('.contact__input');

    input.addEventListener('input', () => {
      if (field.classList.contains('contact__field--error')) {
        setError(field, !isFieldValid(input));
      }
    });

    input.addEventListener('blur', () => {
      if (input.value.trim() !== '') {
        setError(field, !isFieldValid(input));
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let firstInvalid = null;

    fields.forEach((field) => {
      const input = field.querySelector('.contact__input');
      const isValid = isFieldValid(input);

      setError(field, !isValid);

      if (!isValid && !firstInvalid) {
        firstInvalid = input;
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();

      return;
    }

    form.reset();
  });
}

const expandableTexts = document.querySelectorAll(
  '.gaming__text, .benefits__text',
);
const mobileQuery = window.matchMedia('(max-width: 639.98px)');

const toggleText = (text) => {
  if (!mobileQuery.matches) {
    return;
  }

  const modifier = `${text.classList[0]}--expanded`;
  const isExpanded = text.classList.toggle(modifier);

  text.setAttribute('aria-expanded', String(isExpanded));
};

const syncTexts = () => {
  expandableTexts.forEach((text) => {
    if (mobileQuery.matches) {
      text.setAttribute('tabindex', '0');
      text.setAttribute('aria-expanded', 'false');
    } else {
      text.removeAttribute('tabindex');
      text.removeAttribute('aria-expanded');
      text.classList.remove(`${text.classList[0]}--expanded`);
    }
  });
};

expandableTexts.forEach((text) => {
  text.addEventListener('click', () => toggleText(text));

  text.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleText(text);
    }
  });
});

mobileQuery.addEventListener('change', syncTexts);
syncTexts();
