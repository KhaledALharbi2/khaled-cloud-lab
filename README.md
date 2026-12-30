# Khaled Cloud Lab

My first hands-on cloud project: a static site deployed on Microsoft Azure.

**Live site:** https://mango-glacier-0edbaaa00.5.azurestaticapps.net

## What I built
- Azure subscription with resources organized in the `Khaled-Lab` resource group (UAE North)
- Azure Static Web Apps (Free tier) hosting the site
- Connected to this GitHub repository — every push to `main` deploys automatically (basic CI/CD)

## What I learned
- How an Azure subscription, resource group, and hosting service fit together
- Deploying from GitHub instead of uploading files manually
- Checking service quotas and regions when a deployment fails

## Next steps
- Add a custom domain and HTTPS verification
- Add an Azure Function API behind the site
- Move the setup to infrastructure as code
