const siteRoot = (process.env.PUBLIC_SITE_URL || 'https://portal.creangel.com').replace(/\/+$/, '');
const publicUrl = new URL(siteRoot);
const rootLink = (pathname) => `${siteRoot}${pathname}`;

module.exports = {
  title: 'Documentación IFINDIT',
  tagline: 'Productos y capacidades de la plataforma IFINDIT',
  url: publicUrl.origin,
  baseUrl: '/documentacion/',
  trailingSlash: true,
  favicon: rootLink('/assets/favicon-32.png'),
  onBrokenLinks: 'throw',
  onDuplicateRoutes: 'throw',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    localeConfigs: {
      es: {label: 'ES', htmlLang: 'es-CO'},
      en: {label: 'EN', htmlLang: 'en'},
    },
  },
  markdown: {
    format: 'md',
    hooks: {onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw'},
  },
  stylesheets: ['/documentacion/css/iconos-y-fuentes.css'],
  headTags: ['open-sans-300', 'open-sans-400', 'poppins-600'].map(f => ({
    tagName: 'link',
    attributes: {rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: 'anonymous', href: `/documentacion/fonts/${f}.woff2`},
  })),
  presets: [['classic', {
    docs: {
      routeBasePath: '/',
      sidebarPath: require.resolve('./sidebars.js'),
      beforeDefaultRemarkPlugins: [
        [require('./plugins/remark-site-assets'), {siteRoot}],
        require('./plugins/remark-video-guides'),
      ],
    },
    blog: false,
    pages: false,
    theme: {customCss: require.resolve('./src/css/custom.css')},
  }]],
  themeConfig: {
    image: rootLink('/assets/og-creangel.png'),
    colorMode: {defaultMode: 'light', disableSwitch: true, respectPrefersColorScheme: false},
    navbar: {
      logo: {
        alt: 'Creangel',
        src: rootLink('/assets/logo-creangel.png'),
        href: rootLink('/'),
        width: 272,
        height: 67,
        style: {width: 'auto'},
      },
      // Mismos enlaces, orden y botón que la barra del portal; «Documentación» es esta sección.
      items: [
        {href: rootLink('/productos/'), label: 'Productos', position: 'left', target: '_self'},
        {href: rootLink('/plataforma/'), label: 'Plataforma', position: 'left', target: '_self'},
        {href: rootLink('/casos-de-exito/'), label: 'Casos de éxito', position: 'left', target: '_self'},
        {to: '/', label: 'Documentación', position: 'left', activeBaseRegex: '.*'},
        {href: rootLink('/recursos/'), label: 'Recursos', position: 'left', target: '_self'},
        {href: rootLink('/empresa/quienes-somos/'), label: 'Creangel', position: 'left', target: '_self'},
        {href: rootLink('/buscar/'), label: 'Buscar', position: 'left', target: '_self'},
        {href: rootLink('/contacto/'), label: 'Solicitar demostración', position: 'right', target: '_self', className: 'navbar__cta'},
        {type: 'localeDropdown', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      logo: {alt: 'Creangel', src: 'img/logo-creangel-blanco.webp', href: rootLink('/'), width: 189, height: 40},
      links: [
        {title: 'Hablemos', items: [
          {label: 'soluciones@creangel.com', href: 'mailto:soluciones@creangel.com'},
          {label: '+57 601 221 8097', href: 'tel:+576012218097'},
          {html: 'Bogotá, Colombia'},
        ]},
        {title: 'Documentación', items: [
          {label: 'IFINDIT Search', to: '/productos/ifindit-search/'},
          {label: 'IFINDIT Dashboard', to: '/productos/ifindit-dashboard/'},
          {label: 'IFINDIT Data Catalog', to: '/productos/ifindit-data-catalog/'},
          {label: 'IFINDIT ChatGen', to: '/productos/ifindit-chatgen/'},
          {label: 'IFINDIT Clasificador de PQRS', to: '/productos/ifindit-clasificador-pqrs/'},
          {label: 'IFINDIT LakeHouse', to: '/plataforma/lakehouse/'},
          {label: 'IFINDIT Auth IAM', to: '/plataforma/auth-iam/'},
        ]},
        {title: 'Explore', items: [
          {label: 'Plataforma IFINDIT', href: rootLink('/plataforma/')},
          {label: 'Productos', href: rootLink('/productos/')},
          {label: 'Casos de éxito', href: rootLink('/casos-de-exito/')},
          {label: 'Contacto', href: rootLink('/contacto/')},
        ]},
        {title: 'Recursos', items: [
          {label: 'Documentos', href: rootLink('/recursos/documentos/')},
          {label: 'Multimedia', href: rootLink('/recursos/multimedia/')},
          {label: 'Centro de soporte', href: rootLink('/soporte/')},
          {label: 'Solicitar demostración', href: rootLink('/contacto/')},
        ]},
      ],
      copyright: `© ${new Date().getFullYear()} Creangel Ltda.`,
    },
    tableOfContents: {minHeadingLevel: 2, maxHeadingLevel: 3},
  },
};
