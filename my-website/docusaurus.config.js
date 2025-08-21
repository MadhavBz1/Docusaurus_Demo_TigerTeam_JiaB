// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Jam-in-a-Box',
  tagline: 'Business Automation & Digital Labor Technical Enablement',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://github.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/MadhavBz1/Docusaurus_Demo_TigerTeam_JiaB',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'MadhavBz1', // Usually your GitHub org/user name.
  projectName: 'Docusaurus_Demo_TigerTeam_JiaB', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/MadhavBz1/Docusaurus_Demo_TigerTeam_JiaB',
          // Custom doc item component to handle custom labels
          docItemComponent: '@theme/DocItem',
          // Enable custom labels
          sidebarItemsGenerator: async function ({defaultSidebarItemsGenerator, ...args}) {
            const sidebarItems = await defaultSidebarItemsGenerator(args);
            
            // Custom label mappings
            const labelMappings = {
              // 23.0.2 mappings
              '23.0.2/README': 'Start',
              '23.0.2/Additional': 'Tracks & Capabilities Overview',
              '23.0.2/IBM Cloud Pak for Business Automation (End-to-End)/README': 'IBM Cloud Pak for Business Automation Demo',
              '23.0.2/Business Automation Application/README': 'IBM Business Automation Application',
              '23.0.2/Decisions/README': 'IBM Automation Decision Services',
              '23.0.2/Document Processing/README': 'IBM Automation Document Processing',
              '23.0.2/Business Automation Insights/README': 'IBM Business Automation Insights',
              '23.0.2/Workflow/README': 'IBM Business Automation Workflow',
              '23.0.2/Content/README': 'IBM FileNet Content Manager',
              '23.0.2/watsonx Orchestrate/README': 'IBM watsonx Orchestrate',
              '23.0.2/Process Mining/README': 'IBM Process Mining',
              '23.0.2/Robotic Process Automation/README': 'IBM Robotic Process Automation',
              '23.0.2/Bring-up/README': 'Home',
              '23.0.2/Bring-up/Bring-Up-Lab-1/README': 'Rapid Deployment Scripts',
              '23.0.2/Bring-up/Bring-Up-Lab-1/Exercise-1-Prepare': 'Prepare',
              '23.0.2/Bring-up/Bring-Up-Lab-1/Exercise-2-Deploy-DB2': 'Deploy DB2',
              '23.0.2/Bring-up/Bring-Up-Lab-1/Exercise-3-Create-DB2-Databases': 'Create DB2 Databases',
              '23.0.2/Bring-up/Bring-Up-Lab-1/Exercise-4-Deploy-CP4BA-Operator': 'Deploy CP4BA Operator',
              '23.0.2/Bring-up/Bring-Up-Lab-1/Exercise-5-Deploy-CP4BA': 'Deploy CP4BA',
              '23.0.2/Solutions/Client Onboarding/README': 'Single User Environment CP4BA 23.0.2',
              '23.0.2/Solutions/Client Onboarding/README_2302_SelfDeploy': 'Self-deploy scenario to CP4BA 23.0.2',
              '23.0.2/Solutions/Client Onboarding/AccessingBastionHostViaRDP': 'Accessing Bastion Host Via RDP',
              
              // 25.0.0 mappings
              '25.0.0/README': 'Start',
              '25.0.0/TracksCapabilitiesOverview': 'Tracks & Capabilities Overview',
              '25.0.0/IBM Cloud Pak for Business Automation (End-to-End)/README': 'IBM Cloud Pak for Business Automation Demo',
              '25.0.0/Business Automation Application/README': 'IBM Business Automation Application',
              '25.0.0/Business Automation Insights/README': 'IBM Business Automation Insights',
              '25.0.0/Decisions/README': 'IBM Automation Decision Services',
              '25.0.0/Workflow/README': 'IBM Business Automation Workflow',
              '25.0.0/Content/README': 'IBM FileNet Content Manager',
              '25.0.0/Solutions/Client Onboarding/README': 'Single User Environment CP4BA 25.0.0',
              '25.0.0/Solutions/Client Onboarding/README_2500_ApolloBA_CP4BADemos': 'ApolloBA CP4BA 25.0.0',
              '25.0.0/Solutions/Client Onboarding/README_2500_SelfDeploy': 'Self-deploy scenario to CP4BA 25.0.0',
              
              // BAMOE mappings
              'BAMOE/README': 'IBM Business Automation Manager Open Editions',
              
              // 24.0.1 mappings
              '24.0.1/README': 'Start',
              '24.0.1/Additional': 'Tracks & Capabilities Overview',
              '24.0.1/IBM Cloud Pak for Business Automation (End-to-End)/README': 'IBM Cloud Pak for Business Automation Demo',
              '24.0.1/Business Automation Application/README': 'IBM Business Automation Application',
              '24.0.1/Business Automation Insights/README': 'IBM Business Automation Insights',
              '24.0.1/Decisions/README': 'IBM Automation Decision Services',
              '24.0.1/Workflow/README': 'IBM Business Automation Workflow',
              '24.0.1/Content/README': 'IBM FileNet Content Manager',
              '24.0.1/watsonx Orchestrate/README': 'IBM watsonx Orchestrate',
              '24.0.1/Robotic Process Automation/README': 'IBM Robotic Process Automation',
              '24.0.1/Solutions/Client Onboarding/README_2401_ApolloBA_CP4BADemos': 'ApolloBA CP4BA 24.0.1',
              '24.0.1/Solutions/Client Onboarding/README_2401_SelfDeploy': 'Self-deploy scenario to CP4BA 24.0.1',
              
              // 24.0.0 mappings
              '24.0.0/README': 'Start',
              '24.0.0/Additional': 'Tracks & Capabilities Overview',
              '24.0.0/IBM Cloud Pak for Business Automation (End-to-End)/README': 'IBM Cloud Pak for Business Automation Demo',
              '24.0.0/Business Automation Application/README': 'IBM Business Automation Application',
              '24.0.0/Decisions/README': 'IBM Automation Decision Services',
              '24.0.0/Document Processing/README': 'IBM Automation Document Processing',
              '24.0.0/Business Automation Insights/README': 'IBM Business Automation Insights',
              '24.0.0/Workflow/README': 'IBM Business Automation Workflow',
              '24.0.0/Content/README': 'IBM FileNet Content Manager',
              '24.0.0/watsonx Orchestrate/README': 'IBM watsonx Orchestrate',
              '24.0.0/Process Mining/README': 'IBM Process Mining',
              '24.0.0/Robotic Process Automation/README': 'IBM Robotic Process Automation',
              '24.0.0/Bring-Up/README': 'Home',
              '24.0.0/Bring-Up/Bring-Up-Lab-2/README': 'Regular Deployment Scripts',
              '24.0.0/Bring-Up/Bring-Up-Lab-2/Exercise-1-Prepare': 'Prepare',
              '24.0.0/Bring-Up/Bring-Up-Lab-2/Exercise-2-Deploy-Operator': 'Deploy',
              '24.0.0/Bring-Up/Bring-Up-Lab-2/Exercise-3-Prepare-Deployment': 'Preparing the Deployment',
              '24.0.0/Bring-Up/Bring-Up-Lab-2/Exercise-4-Deploy-PostgreSQL': 'Deploy PostgreSQL',
              '24.0.0/Bring-Up/Bring-Up-Lab-2/Exercise-5-Configure-LDAP': 'Apply LDAP Configuration',
              '24.0.0/Bring-Up/Bring-Up-Lab-2/Exercise-6-Generating-DBs': 'Generating CP4BA Databases and Verifying Configuration',
              '24.0.0/Bring-Up/Bring-Up-Lab-2/Exercise-7-Deploy-CP4BA': 'Deploy CP4BA',
              '24.0.0/Bring-Up/Bring-Up-Lab-2/Exercise-8-PostDeployment': 'Post Deployment Steps / Deployment Verification',
              '24.0.0/Bring-Up/Bring-Up-Lab-2/Appendix-A-Troubleshooting': 'Appendix A',
              '24.0.0/Solutions/Client Onboarding/README_2400_ApolloBA_CP4BADemos': 'ApolloBA CP4BA 24.0.0',
              '24.0.0/Solutions/Client Onboarding/README_2400_SelfDeploy': 'Self-deploy scenario to CP4BA 24.0.0',
            };
            
            function applyCustomLabels(items) {
              return items.map(item => {
                if (item.type === 'doc' && labelMappings[item.id]) {
                  return {
                    ...item,
                    label: labelMappings[item.id],
                  };
                }
                if (item.type === 'category') {
                  return {
                    ...item,
                    items: applyCustomLabels(item.items),
                  };
                }
                return item;
              });
            }
            
            return applyCustomLabels(sidebarItems);
          },
        },
        blog: false, // Disable blog
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
      navbar: {
        title: 'BA&DL Jam-in-a-Box',
        logo: {
          alt: 'CP4BA Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'cp4ba2302Sidebar',
            position: 'left',
            label: '23.0.2',
          },
          {
            type: 'docSidebar',
            sidebarId: 'cp4ba2500Sidebar',
            position: 'left',
            label: '25.0.0',
          },
          {
            type: 'docSidebar',
            sidebarId: 'cp4ba2401Sidebar',
            position: 'left',
            label: '24.0.1',
          },
          {
            type: 'docSidebar',
            sidebarId: 'cp4ba2400Sidebar',
            position: 'left',
            label: '24.0.0',
          },
          {
            type: 'docSidebar',
            sidebarId: 'bamoeSidebar',
            position: 'left',
            label: 'BAMOE',
          },
          {
            href: 'https://github.com/IBM/cp4ba-jam-in-a-box',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Documentation',
                to: '/docs/23.0.2/',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Stack Overflow',
                href: 'https://stackoverflow.com/questions/tagged/docusaurus',
              },
              {
                label: 'Discord',
                href: 'https://discordapp.com/invite/docusaurus',
              },
              {
                label: 'X',
                href: 'https://x.com/docusaurus',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/facebook/docusaurus',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} My Project, Inc. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
