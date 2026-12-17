'use strict';

/*-----------------------------------*\
  #PORTFOLIO APPLICATION
\*-----------------------------------*/

document.addEventListener('DOMContentLoaded', () => {

  const DATA = window.PORTFOLIO_DATA;

  if (!DATA) {
    console.error('Portfolio data not found. Check assets/js/data.js');
    return;
  }


  /*-----------------------------------*\
    #HELPERS
  \*-----------------------------------*/

  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

  const escapeHTML = (value = '') =>
    String(value).replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]);

  const safeURL = (value = '') => {
    try {
      const url = new URL(value, document.baseURI);

      if (['http:', 'https:', 'file:'].includes(url.protocol)) {
        return url.href;
      }

      return '';
    } catch {
      return '';
    }
  };

  const renderTags = (items = []) => `
    <ul class="skill-tags">
      ${items.map(item => `
        <li class="skill-tag">${escapeHTML(item)}</li>
      `).join('')}
    </ul>
  `;


  /*-----------------------------------*\
    #PERSONAL INFORMATION
  \*-----------------------------------*/

  function renderPersonalInfo() {

    const {
      personal
    } = DATA;

    document.title =
      `${personal.name} - ${personal.designation}`;

    $('#profile-name').textContent = personal.name;

    $('#profile-designation').textContent =
      personal.designation;

    $('#profile-avatar').src = personal.avatar;

    $('#profile-avatar').alt =
      `${personal.name} profile photo`;

    const favicon = $('link[rel="shortcut icon"]');

    if (favicon && personal.favicon) {
      favicon.href = personal.favicon;
    }

    const contacts = [
      {
        title: 'Email',
        value: personal.email,
        icon: 'mail-outline',
        href: `mailto:${personal.email}`
      },
      {
        title: 'Phone',
        value: personal.phone,
        icon: 'phone-portrait-outline',
        href: `tel:${personal.phone.replace(/\s/g, '')}`
      },
      {
        title: 'Location',
        value: personal.location,
        icon: 'location-outline'
      }
    ];

    function mapContacts (list){
        return list.map(contact => `
          <li class="contact-item">
            <div class="icon-box">
              <ion-icon name="${contact.icon}"></ion-icon>
            </div>
            <div class="contact-info">
              <p class="contact-title"> ${escapeHTML(contact.title)} </p>
              ${contact.href
                ? `<a class="contact-link"
                    href="${escapeHTML(contact.href)}">
                    ${escapeHTML(contact.value)}
                  </a>`
                : `<address>${escapeHTML(contact.value)}</address>`
              }
            </div>
          </li>
        `).join('');
    }

    $('#sidebar-contacts').innerHTML = mapContacts(contacts);

    $('#contact-page-list').innerHTML = mapContacts(contacts.slice(0,-1));

    $('#social-links').innerHTML =
      personal.socialLinks.map(social => {

        const href = safeURL(social.url);

        if (!href) return '';

        return `
          <li class="social-item">
            <a
              href="${escapeHTML(href)}"
              class="social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="${escapeHTML(social.name)}"
            >
              <ion-icon name="${escapeHTML(social.icon)}"></ion-icon>
            </a>
          </li>
        `;

      }).join('');

    if (personal.resume) {

      const resumeURL = safeURL(personal.resume);

      if (resumeURL) {
        const safeResumeHref = escapeHTML(resumeURL);
        const sidebarResume = $('#resume-download');
        const pageResume = $('#resume-page-download');

        if (sidebarResume) {
          sidebarResume.innerHTML = `
            <a
              href="${safeResumeHref}"
              class="resume-btn resume-btn--compact"
              download="Rahul-Ghaskata-Resume.pdf"
              rel="noopener noreferrer"
              aria-label="Download Resume PDF"
              title="Download Resume (PDF)"
            >
              <ion-icon name="document-text-outline"></ion-icon>
              <span>Resume</span>
              <ion-icon name="download-outline" class="resume-btn__arrow"></ion-icon>
            </a>
          `;
        }

        if (pageResume) {
          pageResume.innerHTML = `
            <a
              href="${safeResumeHref}"
              class="resume-btn"
              download="Rahul-Ghaskata-Resume.pdf"
              rel="noopener noreferrer"
            >
              <ion-icon name="download-outline" class="resume-btn__arrow"></ion-icon>
              <span>Download Resume</span>
              <span class="resume-badge">PDF</span>
            </a>
          `;
        }
      }
    }

  }


  /*-----------------------------------*\
    #ABOUT
  \*-----------------------------------*/

  function renderAbout() {

    const { about } = DATA;

    $('#about-title').textContent = about.title;

    $('#about-content').innerHTML =
      about.description.map(paragraph => `
        <p>${escapeHTML(paragraph)}</p>
      `).join('');

  }


  /*-----------------------------------*\
    #SKILLS
  \*-----------------------------------*/

  function renderSkills() {

    $('#skills-container').innerHTML =
      DATA.skills.map(group => `
        <div class="skill-group">

          <h4 class="h4 skill-group-title">
            ${escapeHTML(group.category)}
          </h4>

          ${renderTags(group.items)}

        </div>
      `).join('');

    $('#languages-container').innerHTML =
      DATA.languages.map(language => `
        <li class="skill-tag">
          ${escapeHTML(language)}
        </li>
      `).join('');

  }


  /*-----------------------------------*\
    #EXPERIENCE
  \*-----------------------------------*/

  function renderExperience() {

    $('#experience-container').innerHTML =
      DATA.experience.map(job => `

        <li class="timeline-item">

          <h4 class="h4 timeline-item-title">
            ${escapeHTML(job.designation)}
            — ${escapeHTML(job.company)}
          </h4>

          <span>${escapeHTML(job.duration)}</span>

          ${renderTags(job.technologies)}

          <ul class="timeline-points">
            ${job.responsibilities.map(point => `
              <li>${escapeHTML(point)}</li>
            `).join('')}
          </ul>

        </li>

      `).join('');

  }


  /*-----------------------------------*\
    #EDUCATION
  \*-----------------------------------*/

  function renderEducation() {

    $('#education-container').innerHTML =
      DATA.education.map(item => `

        <li class="timeline-item">

          <h4 class="h4 timeline-item-title">
            ${escapeHTML(item.degree)}
          </h4>

          <span>${escapeHTML(item.duration)}</span>

          <p class="timeline-text">
            ${escapeHTML(item.institution)}
            ${item.location
          ? ` | ${escapeHTML(item.location)}`
          : ''}
          </p>

          ${item.result
          ? `<p class="timeline-text">
                   ${escapeHTML(item.result)}
                 </p>`
          : ''
        }

        </li>

      `).join('');

  }


  /*-----------------------------------*\
    #PORTFOLIO FILTERS
  \*-----------------------------------*/

  let selectedFilter = 'all';

  function renderFilters() {

    const categories = [
      'all',
      ...new Set(
        DATA.projects.map(project => project.company)
      )
    ];

    $('#filter-list').innerHTML =
      categories.map(category => `
        <li class="filter-item">
          <button
            class="${category === selectedFilter ? 'active' : ''}"
            data-filter="${escapeHTML(category)}"
          >
            ${escapeHTML(category === 'all' ? 'All' : category)}
          </button>
        </li>
      `).join('');

    $('#select-list').innerHTML =
      categories.map(category => `
        <li class="select-item">
          <button data-filter="${escapeHTML(category)}">
            ${escapeHTML(category === 'all' ? 'All' : category)}
          </button>
        </li>
      `).join('');

    updateFilterLabel();

  }


  function updateFilterLabel() {

    const label =
      selectedFilter === 'all'
        ? 'All'
        : selectedFilter;

    $('[data-select-value]').textContent = label;

    $$('[data-filter]').forEach(button => {

      const isActive =
        button.dataset.filter === selectedFilter;

      button.classList.toggle('active', isActive);

      button.setAttribute(
        'aria-pressed',
        String(isActive)
      );

    });

  }


  /*-----------------------------------*\
    #PROJECTS
  \*-----------------------------------*/

  function renderProjects() {

    const filteredProjects = DATA.projects.filter(project => {

      return (
        selectedFilter === 'all' ||
        project.company === selectedFilter
      );

    });

    $('#project-list').innerHTML =
      filteredProjects.map(project => {

        const image = safeURL(project?.image);
        var projectImg = '';
        if (project?.image && typeof project?.image != "undefined") {
          projectImg = `<div class="project-img"><img src="${escapeHTML(image)}" alt="${escapeHTML(project.title)}" loading="lazy"> </div>`;
        }

        return `
            <li class="project-item" >

              ${projectImg}

            <h3 class="project-title">
              ${escapeHTML(project.title)}
            </h3>

            <p class="project-category">
              ${escapeHTML(project.company)}
            </p>

            ${project.category
            ? `<p class="project-category">
                     ${escapeHTML(project.category)}
                   </p>`
            : ''
          }

            <p class="project-meta">
              ${escapeHTML(project.technologies.join(' • '))}
            </p>

            <p class="project-desc">
              ${escapeHTML(project.description)}
            </p>

          </li >

            `;

      }).join('');

    updateFilterLabel();

    $('#project-list').classList.remove('filter-refresh');

    // Restart entrance animation
    void $('#project-list').offsetWidth;

    $('#project-list').classList.add('filter-refresh');

  }


  /*-----------------------------------*\
    #FILTER EVENTS
  \*-----------------------------------*/

  function initPortfolioFilters() {

    $('#filter-list').addEventListener('click', event => {

      const button = event.target.closest('[data-filter]');

      if (!button) return;

      selectedFilter = button.dataset.filter;

      renderProjects();

    });

    $('#select-list').addEventListener('click', event => {

      const button = event.target.closest('[data-filter]');

      if (!button) return;

      selectedFilter = button.dataset.filter;

      renderProjects();

      const select = $('[data-select]');

      select.classList.remove('active');
      select.setAttribute('aria-expanded', 'false');

    });

    $('[data-select]').addEventListener('click', function () {

      const active = this.classList.toggle('active');

      this.setAttribute('aria-expanded', String(active));

    });

    document.addEventListener('click', event => {

      const select = $('[data-select]');

      if (
        !select.contains(event.target) &&
        !$('#select-list').contains(event.target)
      ) {
        select.classList.remove('active');
        select.setAttribute('aria-expanded', 'false');
      }

    });

  }


  /*-----------------------------------*\
    #NAVIGATION
  \*-----------------------------------*/

  function initNavigation() {

    const navLinks = $$('[data-nav-link]');
    const pages = $$('[data-page]');

    navLinks.forEach(link => {

      link.addEventListener('click', () => {

        const target = link.dataset.navLink;

        pages.forEach(page => {
          page.classList.toggle(
            'active',
            page.dataset.page === target
          );
        });

        navLinks.forEach(nav => {
          nav.classList.toggle(
            'active',
            nav === link
          );
        });

        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });

      });

    });

  }


  /*-----------------------------------*\
    #SIDEBAR
  \*-----------------------------------*/

  function initSidebar() {

    const sidebar = $('[data-sidebar]');
    const button = $('[data-sidebar-btn]');

    button.addEventListener('click', () => {

      const active = sidebar.classList.toggle('active');

      button.setAttribute('aria-expanded', String(active));

      button.querySelector('span').textContent =
        active ? '✕' : '⩸';
    });

  }


  /*-----------------------------------*\
    #CONTACT MAP
  \*-----------------------------------*/

  // function renderMap() {

  //   const query = DATA.contact.mapQuery;

  //   $('#contact-map').src =
  //     `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=14&output=embed`;

  // }


  /*-----------------------------------*\
    #CONTACT FORM
  \*-----------------------------------*/

  function initContactForm() {

    const form = $('#contact-form');

    form.addEventListener('submit', event => {

      event.preventDefault();

      if (!form.reportValidity()) return;

      const formData = new FormData(form);

      const name = formData.get('fullname');
      const email = formData.get('email');
      const message = formData.get('message');

      const subject = encodeURIComponent(
        `Portfolio Contact - ${name}`
      );

      const body = encodeURIComponent(
        `Name: ${name}\n` +
        `Email: ${email}\n\n` +
        `Message:\n${message}`
      );

      const recipient = DATA.contact.formEmail;

      window.location.href =
        `mailto:${recipient}?subject=${subject}&body=${body}`;

    });

  }


  /*-----------------------------------*\
    #INITIALIZE APPLICATION
  \*-----------------------------------*/

  function init() {

    renderPersonalInfo();

    renderAbout();

    renderSkills();

    renderExperience();

    renderEducation();

    renderFilters();

    renderProjects();

    // renderMap();

    initNavigation();

    initSidebar();

    initPortfolioFilters();

    initContactForm();

    console.log('Portfolio initialized successfully.');

  }

  init();

});
