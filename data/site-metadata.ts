export const SITE_METADATA = {
  title: `Tech Navigator | Career Development Hub for Software Engineers & Tech Professionals`,
  author: 'Tech Navigator',
  headerTitle: `Tech Navigator`,
  description:
    'Your comprehensive tech career resource featuring expert guides on software engineering, product management, system design, and technical interviews. Explore specialized content on algorithms, frontend/backend development, AI/ML, DevOps, and professional growth strategies to advance your career in tech.',
  keywords:
    'Technical interviews, System design, Product management, Algorithms, Data structures, Backend architecture, Frontend development, DevOps, Computer science fundamentals, AI, Machine learning, Big data, Software engineering career, Cloud computing, CI/CD, Microservices, React, Flutter, Technical leadership, UX design, Database optimization, High-scale systems',
  language: 'en-us',
  theme: 'system', // system, dark or light
  siteUrl: 'https://aitips.io',
  siteRepo: 'https://github.com/wujunqi/aitips.io',
  siteLogo: `${process.env.BASE_PATH || ''}/static/images/logo.svg`,
  socialBanner: `${process.env.BASE_PATH || ''}/static/images/twitter-card.jpeg`,
  email: 'aisosool2025@gmail.com',
  github: 'https://github.com/wujunqi',
  // x: 'https://x.com/hta218_',
  // facebook: 'https://facebook.com/hta218',
  // youtube: 'https://www.youtube.com/@hta218_',
  // linkedin: 'https://www.linkedin.com/in/hta218',
  // threads: 'https://www.threads.net/hta218_',
  // instagram: 'https://www.instagram.com/hta218_',
  locale: 'en-US',
  stickyNav: true,
  // goodreadsBookshelfUrl: 'https://www.goodreads.com/review/list/179720035-leo-huynh',
  // goodreadsFeedUrl: 'https://www.goodreads.com/review/list_rss/179720035',
  // imdbRatingsList: 'https://www.imdb.com/user/ur154483197/ratings/?view=grid',
  analytics: {
    umamiAnalytics: {
      websiteId: process.env.NEXT_UMAMI_ID,
      shareUrl: 'https://analytics.leohuynh.dev/share/c9ErglxqzY5CQJ8g/leohuynh.dev',
    },
  },
  newsletter: {
    // supports mailchimp, buttondown, convertkit, klaviyo, revue, emailoctopus, beehive
    // Please add your .env file and modify it according to your selection
    provider: 'buttondown',
  },
  comments: {
    giscusConfigs: {
      repo: process.env.NEXT_PUBLIC_GISCUS_REPO!,
      repositoryId: process.env.NEXT_PUBLIC_GISCUS_REPOSITORY_ID!,
      category: process.env.NEXT_PUBLIC_GISCUS_CATEGORY!,
      categoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID!,
      mapping: 'title', // supported options: pathname, url, title
      reactions: '1', // Emoji reactions: 1 = enable / 0 = disable
      metadata: '0',
      theme: 'light',
      darkTheme: 'transparent_dark',
      themeURL: '',
      lang: 'en',
    },
  },
  search: {
    kbarConfigs: {
      // path to load documents to search
      searchDocumentsPath: '/search.json',
    },
  },
  support: {
    buyMeACoffee: 'https://www.buymeacoffee.com/leohuynh.dev',
    paypal: 'https://paypal.me/hta218?country.x=VN&locale.x=en_US',
    kofi: 'https://ko-fi.com/hta218',
  },
}
