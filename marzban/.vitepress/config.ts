import { DefaultTheme, LocaleSpecificConfig, defineConfig } from 'vitepress'
import englishThemeConfig from '../en/config'
import persianThemeConfig from '../fa/config'
import russianThemeConfig from '../ru/config'

type ThemeConfig = LocaleSpecificConfig<DefaultTheme.Config> & { label: string; link?: string }

export const BASE = '/marzeta.github.io/'

const persianLang: ThemeConfig = {
  label: 'فارسی',
  lang: 'fa',
  dir: 'rtl',
  title: 'Marzeta',
  description: '',
  link: '/',
  themeConfig: persianThemeConfig,
}

const englishLang: ThemeConfig = {
  title: 'Marzeta',
  description: '',
  label: 'English',
  lang: 'en',
  link: '/',
  themeConfig: englishThemeConfig,
}

const russianLang: ThemeConfig = {
  title: 'Marzeta',
  description: '',
  label: 'Русский',
  lang: 'ru',
  link: '/',
  themeConfig: russianThemeConfig,
}

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'Marzeta',
  description: 'Unified Proxy Management & Anti-Censorship Platform',
  base: BASE,
  cleanUrls: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${BASE}images/marzeta-logo.svg` }],
  ],
  lang: 'en',
  locales: {
    en: { ...englishLang, link: '/en/' },
    ru: { ...russianLang, link: '/ru/' },
    fa: {
      ...persianLang,
      link: '/fa/',
    },
  },
  themeConfig: {
    i18nRouting: true,
    logo: '/images/marzeta-logo.svg',
    socialLinks: [{ icon: 'github', link: 'https://github.com/cfuser0x11/marzeta' }],
    search: {
      provider: 'local',
    },
  },
  sitemap: {
    hostname: 'https://cfuser0x11.github.io/marzeta.github.io',
  },
})
