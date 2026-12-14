import { defineConfig, markdown, openapi } from "sourcey";

export default defineConfig({
  name: "Cirrus Documentation",
  theme: {
    preset: "default",
    colors: {
      primary: "#106ebc",
      light: "#d8eafb",
      dark: "#106ebc",
    },
    fonts: {
      sans: "Inter",
    },
  },
  logo: {
    light: "./assets/logo.png",
    dark: "./assets/logo-white.png",
  },
  navbar: {
    links: [
        { type: "menu", label: "Tools", links: [
          { type: "link", href: "https://toolbox.cirrusidentity.com/architecture.html", label: "Cirrus Designer" },
          { type: "link", href: "https://samlguy.com/", label: "Identity Debugger" },
        ] },
    ],
    primary: {
      type: "button",
      label: "Request Demo",
      href: "https://www.cirrusidentity.com/talk-to-us",
    },
  },
  navigation: {
    tabs: [
      {
        tab: "Overview", // Appears as the first tab in the top bar
        slug: "",
        // Omit `slug` (or set `slug: ""`) so `index.md` compiles directly to `dist/index.html`
        source: markdown({
          groups: [
            {
              group: "Overview",
              pages: ["index.md"],
            },
          ]
        }),
      },
      {
        tab: "Cirrus Bridge",
        slug: "bridge",
        source: markdown({
          groups: [
            {
              group: "Bridge Overview",
              pages: ["bridge/overview/introduction.md", "bridge/overview/getting-started.md"],
            },
            {
              group: "Enterprise Bridge - Entra ID",
              pages: ["bridge/enterprise/entra/*"],
            },
            {
              group: "Enterprise Bridge - Okta",
              pages: ["bridge/enterprise/okta/*"],
            },
            {
              group: "Enterprise Bridge - Duo SSO",
              pages: ["bridge/enterprise/duo/*"],
            },
            {
              group: "Standalone Bridge",
              pages: ["bridge/standalone/*"],
            },
            {
              group: "Application Integrations",
              pages: ["proxy/integrations/cas/*", "proxy/integrations/saml/*"],
            },
            {
              group: "Other Configuration",
              pages: ["bridge/other/*"],
            },
          ],
        }),
      },
      {
        tab: "Cirrus Proxy",
        slug: "proxy",
        source: markdown({
          groups: [
            {
              group: "Proxy Overview",
              pages: ["proxy/overview/*"],
            },
            {
              group: "Authentication Integrations",
              pages: ["proxy/authentication/*"],
            },
            {
              group: "Application Integrations",
              pages: ["proxy/integrations/cas/*", "proxy/integrations/oidc/*", "proxy/integrations/saml/*", "proxy/integrations/federation/*"],
            },
            {
              group: "Cirrus Gateway Provider Setup",
              pages: ["proxy/gateway/*"],
            },
          ],
        }),
      },
      {
        tab: "Managed Identities",
        slug: "managed-identities",
        source: markdown({
          groups: [
            {
              group: "Managed Identities Overview",
              pages: ["managed-identities/overview/*"],
            },
            {
              group: "Identities",
              pages: ["managed-identities/identity/*"],
            },
            {
              group: "Credentials",
              pages: ["managed-identities/credential/*"],
            },
            {
              group: "Attribute Collections",
              pages: ["managed-identities/attribute-collections/*"],
            },
            {
              group: "Administration",
              pages: ["managed-identities/administration/*"],
            },
          ],
        }),
      },
      {
        tab: "Guides",
        slug: "guides",
        source: markdown({
          groups: [
            {
              group: "Applicant Access",
              pages: ["guides/slate/*"],
            },
            {
              group: "REFEDS Assurance",
              pages: ["guides/refeds/assurance"],
            },
            {
              group: "Custom UI Content",
              pages: ["guides/idworkflow/*"],
            },
            {
              group: "Cirrus Console",
              pages: ["guides/console/*"],
            },
            {
              group: "Log Export & API",
              pages: ["guides/logs/*"],
            },
          ],
        }),
      },
      {
        tab: "Identities API",
        slug: "identities-api",
        source: openapi("./identity.json"),
      },
      {
        tab: "Log API",
        slug: "log-api",
        source: openapi("./log.json"),
      },
    ],
  },
});
