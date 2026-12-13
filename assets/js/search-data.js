// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-excited-to-start-my-phd-jcu-s-centre-for-tropical-environmental-and-sustainability-science-sparkles",
          title: 'Excited to start my PhD @ JCU’s Centre for Tropical Environmental and Sustainability...',
          description: "",
          section: "News",},{id: "news-won-best-proposal-presentation-at-zoology-and-ecology-north-queensland",
          title: 'Won best proposal presentation at Zoology and Ecology North Queensland!',
          description: "",
          section: "News",},{id: "news-learned-hands-on-how-to-apply-terrestrial-laser-scanning-in-the-field-with-people-from-ghent-university-s-q-forest-lab",
          title: 'Learned hands-on how to apply terrestrial laser scanning in the field with people...',
          description: "",
          section: "News",},{id: "news-campaigned-with-leeds-university-s-thermos-project-people-to-understand-the-effects-of-heat-and-drought-on-rainforest-functioning",
          title: 'Campaigned with Leeds University’s THERMOS project people to understand the effects of heat...',
          description: "",
          section: "News",},{id: "news-my-first-thesis-chapter-has-just-been-published-in-agricultural-and-forest-meteorology",
          title: 'My first thesis chapter has just been published in Agricultural and Forest Meteorology!...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-07-18/";
            },},{id: "news-so-excited-to-present-at-the-esa2025-conference-in-adelaide",
          title: 'So excited to present at the ESA2025 conference in Adelaide 🌳',
          description: "",
          section: "News",},{id: "news-published-a-thesis-chapter-in-hydrological-processes",
          title: 'Published a thesis chapter in Hydrological Processes! 🎉',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-05-15/";
            },},{id: "news-delivered-a-talk-at-atbc2026-in-xishuangbanna",
          title: 'Delivered a talk at ATBC2026 in Xishuangbanna 🪷',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-06-30/";
            },},{id: "news-just-returned-from-two-weeks-of-teaching-field-ecology-in-the-daintree",
          title: 'Just returned from two weeks of teaching Field Ecology in the Daintree 🌳...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-08-14/";
            },},{id: "news-fresh-paper-on-the-long-term-decline-of-carbon-stocks-and-sinks-in-brazilian-forests",
          title: 'Fresh paper on the long-term decline of carbon stocks and sinks in Brazilian...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-08-17/";
            },},{id: "news-spent-a-productive-weekend-in-the-field-co-teaching-restoration-ecology-for-undergraduate-and-postgraduate-jcu-students",
          title: 'Spent a productive weekend in the field co-teaching Restoration Ecology for undergraduate and...',
          description: "",
          section: "News",},{id: "news-successfully-passed-my-pre-completion-seminar-one-step-closer-to-thesis-submission",
          title: 'Successfully passed my pre-completion seminar! One step closer to thesis submission 🎉',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-12-03/";
            },},{id: "projects-seasonal-forest-dynamics-along-environmental-gradients",
          title: 'Seasonal forest dynamics along environmental gradients',
          description: "Undergraduate and master&#39;s research (2016-2020)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/dynamics/";
            },},{id: "projects-evolutionary-ecology-of-tropical-dry-forests",
          title: 'Evolutionary ecology of tropical dry forests',
          description: "MSc project at Federal University of Lavras (2018-2020)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/masters/";
            },},{id: "projects-drought-effects-on-rainforest-plant-water-use",
          title: 'Drought effects on rainforest plant water use',
          description: "PhD project at James Cook University (2023-2027)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/phd/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
