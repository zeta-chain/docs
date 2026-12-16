import { useRouter } from "next/router";
import { DocsThemeConfig, LocaleSwitch, useConfig } from "nextra-theme-docs";

import {
  AppHead,
  Code,
  Heading,
  HeadingLink,
  IconGitHub,
  MainContentWrapper,
  Pre,
  StyledOrderedList,
  StyledUnorderedList,
  ThemeToggle,
} from "~/components/shared";
import { defaultBaseUrl, nextSeoProps } from "~/config/next-seo.config";

/**
 * @description Custom Nextra Docs theme configuration
 * @see https://nextra.site/docs/docs-theme/theme-configuration
 */
const nextraDocsThemeConfig: DocsThemeConfig = {
  docsRepositoryBase: "https://github.com/zeta-chain/docs",

  // Remove logo from the navbar
  logo: null,

  // Add Theme toggle button to the navbar
  navbar: {
    extraContent: (
      <>
        <LocaleSwitch />
        <ThemeToggle className="hidden sm:flex" />
        <a
          href="https://github.com/zeta-chain"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 flex items-center justify-center"
        >
          <IconGitHub className="w-[28px] h-[28px] text-black dark:text-white" />
        </a>
      </>
    ),
  },

  // Add extra components to all rendered pages
  main: MainContentWrapper,

  components: {
    // Render custom components for each html element
    // ...
    table: (props) => (
      <div className="overflow-x-auto mt-8 first:mt-0">
        <table {...props} />
      </div>
    ),
    tr: (props) => <tr {...props} />,
    th: (props) => <th {...props} />,
    td: (props) => <td {...props} />,

    // If there are any h1 (^#\s) rendered in the markdown, it will be rendered as h2 to avoid duplication with Hero component
    h1: (props) => <HeadingLink tag="h2" {...props} />,
    h2: (props) => <HeadingLink tag="h2" {...props} />,
    h3: (props) => <Heading tag="h3" {...props} />,
    h4: (props) => <Heading tag="h4" {...props} />,
    h5: (props) => <Heading tag="h5" {...props} />,
    h6: (props) => <Heading tag="h6" {...props} />,

    p: (props) => (
      <p className="text-base leading-[160%] text-grey-400 dark:text-grey-300 mt-8 first:mt-0" {...props} />
    ),
    ul: (props) => <StyledUnorderedList {...props} />,
    ol: (props) => <StyledOrderedList {...props} />,
    li: (props) => (
      <li className="my-2 text-base leading-[160%] text-grey-400 dark:text-grey-300 relative" {...props} />
    ),
    hr: (props) => <hr className="my-8 first:mt-0 border-t border-grey-200 dark:border-grey-600" {...props} />,
    blockquote: (props) => (
      <blockquote
        className="mt-8 first:mt-0 py-4 px-6 border-l border-[#E34ED6] dark:border-[#00C6EE] text-grey-400 dark:text-grey-300"
        {...props}
      />
    ),
    pre: Pre,
    code: Code,
  },

  // Remove nextra default theme switch in favor of custom theme toggle button
  darkMode: false,

  // Remove default icon/link to the right side of the search bar
  project: {
    icon: null,
  },
  chat: {
    icon: null,
  },
  // Sitewide notice that ZETA moved to Solana. Change `key` to show a new
  // message to readers who dismissed this one.
  banner: {
    key: "zeta-on-solana-2026-12-09",
    text: () => {
      const { locale } = useRouter();

      return (
        <a href="https://hub.zetachain.com/migrate" target="_blank" rel="noopener noreferrer">
          {locale === "zh-CN"
            ? "ZETA 已于 2026 年 12 月 9 日成为 Solana 原生代币，按 1:1 兑换，代码不变。前往迁移门户领取 →"
            : "ZETA moved to Solana as a native token, 1:1 under the same ticker, on Dec 9, 2026. Claim it at the migration portal →"}
        </a>
      );
    },
  },

  // Configure App Head component
  head: <AppHead />,

  // Configure next-seo props
  // Built from the router so the server-rendered HTML (what search engines read)
  // carries each page's own canonical URL. window.location isn't available on the
  // server, which made every page canonicalize to the docs home.
  useNextSeoProps: () => {
    const { asPath, locale, defaultLocale } = useRouter();
    const { frontMatter } = useConfig();

    // On the server, asPath is Nextra's internal file route (`/faq.en-US`,
    // `/index.en-US`); strip the locale suffix. www.zetachain.com serves docs
    // without a trailing slash, so drop that too.
    const path = asPath
      .split(/[?#]/)[0]
      .replace(/\/+$/, "")
      .replace(/\.(?:en-US|zh-CN)$/, "")
      .replace(/^\/index$/, "");
    const base = defaultBaseUrl.replace(/\/+$/, "");
    const urlFor = (l?: string) => `${base}${l && l !== defaultLocale ? `/${l}` : ""}${path}`;
    const url = urlFor(locale);
    const description = frontMatter.description || nextSeoProps.description;

    // Every page exists in both locales (see CLAUDE.md), so each one points search
    // engines at its other-language version. English is the default for everyone else.
    const languageAlternates = [
      { hrefLang: "en-US", href: urlFor("en-US") },
      { hrefLang: "zh-CN", href: urlFor("zh-CN") },
      { hrefLang: "x-default", href: urlFor("en-US") },
    ];

    return {
      ...nextSeoProps,
      canonical: url,
      description,
      languageAlternates,
      openGraph: { ...nextSeoProps.openGraph, url, description, locale: locale === "zh-CN" ? "zh_CN" : "en_US" },
    };
  },

  // Edit search component in the navbar
  search: {
    placeholder: "Search",
  },

  // Edit sidebar component
  sidebar: {
    // Control default sidebar collapse level
    defaultMenuCollapseLevel: 1,
    // Remove title component
    titleComponent: null,
  },

  // Edit table of contents (TOC) component
  toc: {
    title: null,
    backToTop: true,
  },

  // Remove extra elements below the TOC
  editLink: {
    component: null,
  },
  feedback: {
    content: null,
  },

  // Remove last updated date
  gitTimestamp: undefined,

  // Remove nextra bottom page navigation
  navigation: {
    prev: false,
    next: false,
  },

  // Remove footer component
  footer: {
    component: null,
    text: `© ${new Date().getFullYear()} Meta Protocol, Inc`,
  },
  i18n: [
    { locale: "en-US", text: "English" },
    { locale: "zh-CN", text: "中文" },
  ],
};

export default nextraDocsThemeConfig;
