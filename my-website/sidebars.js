// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.

 @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  // CP4BA 23.0.2 sidebar
  cp4ba2302Sidebar: [
    '23.0.2/README',
    '23.0.2/Additional',
    {
      type: 'category',
      label: 'Labs',
      items: [
        '23.0.2/IBM Cloud Pak for Business Automation End to End/README',
        '23.0.2/Business Automation Application/README',
        '23.0.2/Decisions/README',
        '23.0.2/Document Processing/README',
        '23.0.2/Business Automation Insights/README',
        '23.0.2/Workflow/README',
        '23.0.2/Content/README',
        '23.0.2/watsonx Orchestrate/README',
        '23.0.2/Process Mining/README',
        '23.0.2/Robotic Process Automation/README',
        {
          type: 'category',
          label: 'Bring-up Lab',
          items: [
            '23.0.2/Bring-up/README',
            {
              type: 'category',
              label: 'Bring-up Lab 1',
              items: [
                '23.0.2/Bring-up/Bring-Up-Lab-1/README',
                '23.0.2/Bring-up/Bring-Up-Lab-1/Exercise-1-Prepare',
                '23.0.2/Bring-up/Bring-Up-Lab-1/Exercise-2-Deploy-DB2',
                '23.0.2/Bring-up/Bring-Up-Lab-1/Exercise-3-Create-DB2-Databases',
                '23.0.2/Bring-up/Bring-Up-Lab-1/Exercise-4-Deploy-CP4BA-Operator',
                '23.0.2/Bring-up/Bring-Up-Lab-1/Exercise-5-Deploy-CP4BA',
              ],
            },
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'CP4BA Environment Options',
      items: [
        '23.0.2/Solutions/Client Onboarding/README',
        '23.0.2/Solutions/Client Onboarding/README_2302_SelfDeploy',
        '23.0.2/Solutions/Client Onboarding/AccessingBastionHostViaRDP',
      ],
    },
  ],
  
  // CP4BA 25.0.0 sidebar
  cp4ba2500Sidebar: [
    '25.0.0/README',
    '25.0.0/TracksCapabilitiesOverview',
    {
      type: 'category',
      label: 'Labs',
      items: [
        '25.0.0/IBM Cloud Pak for Business Automation End to End/README',
        '25.0.0/Business Automation Application/README',
        '25.0.0/Business Automation Insights/README',
        '25.0.0/Decisions/README',
        '25.0.0/Workflow/README',
        '25.0.0/Content/README',
      ],
    },
    {
      type: 'category',
      label: 'CP4BA Environment Options',
      items: [
        '25.0.0/Solutions/Client Onboarding/README',
        '25.0.0/Solutions/Client Onboarding/README_2500_ApolloBA_CP4BADemos',
        '25.0.0/Solutions/Client Onboarding/README_2500_SelfDeploy',
      ],
    },
  ],
  
  // BAMOE sidebar
  bamoeSidebar: [
    'BAMOE/README',
  ],
  
  // CP4BA 24.0.1 sidebar (Archived)
  cp4ba2401Sidebar: [
    '24.0.1/README',
    '24.0.1/Additional',
    {
      type: 'category',
      label: 'Labs',
      items: [
        '24.0.1/IBM Cloud Pak for Business Automation End to End/README',
        '24.0.1/Business Automation Application/README',
        '24.0.1/Business Automation Insights/README',
        '24.0.1/Decisions/README',
        '24.0.1/Workflow/README',
        '24.0.1/Content/README',
        '24.0.1/watsonx Orchestrate/README',
        '24.0.1/Robotic Process Automation/README',
      ],
    },
    {
      type: 'category',
      label: 'CP4BA Environment Options',
      items: [
        '24.0.1/Solutions/Client Onboarding/README_2401_ApolloBA_CP4BADemos',
        '24.0.1/Solutions/Client Onboarding/README_2401_SelfDeploy',
      ],
    },
  ],
  
  // CP4BA 24.0.0 sidebar (Archived)
  cp4ba2400Sidebar: [
    '24.0.0/README',
    '24.0.0/Additional',
    {
      type: 'category',
      label: 'Labs',
      items: [
        '24.0.0/IBM Cloud Pak for Business Automation End to End/README',
        '24.0.0/Business Automation Application/README',
        '24.0.0/Decisions/README',
        '24.0.0/Document Processing/README',
        '24.0.0/Business Automation Insights/README',
        '24.0.0/Workflow/README',
        '24.0.0/Content/README',
        '24.0.0/watsonx Orchestrate/README',
        '24.0.0/Process Mining/README',
        '24.0.0/Robotic Process Automation/README',
        {
          type: 'category',
          label: 'Bring-up Lab',
          items: [
            '24.0.0/Bring-Up/README',
            {
              type: 'category',
              label: 'Bring-up Lab 2',
              items: [
                '24.0.0/Bring-Up/Bring-Up-Lab-2/README',
                '24.0.0/Bring-Up/Bring-Up-Lab-2/Exercise-1-Prepare',
                '24.0.0/Bring-Up/Bring-Up-Lab-2/Exercise-2-Deploy-Operator',
                '24.0.0/Bring-Up/Bring-Up-Lab-2/Exercise-3-Prepare-Deployment',
                '24.0.0/Bring-Up/Bring-Up-Lab-2/Exercise-4-Deploy-PostgreSQL',
                '24.0.0/Bring-Up/Bring-Up-Lab-2/Exercise-5-Configure-LDAP',
                '24.0.0/Bring-Up/Bring-Up-Lab-2/Exercise-6-Generating-DBs',
                '24.0.0/Bring-Up/Bring-Up-Lab-2/Exercise-7-Deploy-CP4BA',
                '24.0.0/Bring-Up/Bring-Up-Lab-2/Exercise-8-PostDeployment',
                '24.0.0/Bring-Up/Bring-Up-Lab-2/Appendix-A-Troubleshooting',
              ],
            },
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'CP4BA Environment Options',
      items: [
        '24.0.0/Solutions/Client Onboarding/README_2400_ApolloBA_CP4BADemos',
        '24.0.0/Solutions/Client Onboarding/README_2400_SelfDeploy',
      ],
    },
  ],
};

export default sidebars;
