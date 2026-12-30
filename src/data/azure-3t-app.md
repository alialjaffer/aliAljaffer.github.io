---
azure-3t-app:
  name: Azure Three-Tier Web App with Terraform
  short-title: Azure Three-Tier
  caseStudyId: app
  description: A three-tier Azure web app deployed with Terraform and containers, built during the DevOps bootcamp.
  repo: "https://github.com/aliAljaffer/azure-3t-app"
  url: ""
  images:
    - caption: "System Design - In-depth with the Azure Gateway"
      alt-text: ""
      url: https://assets.alialjaffer.com/images/azure-3t-app/sd2.png
  show: true
  date: "2025-09-20"
  type: "project"
  tags: ["Azure", "Terraform", "Networking", "Docker"]
---

## Overview

The frontend and backend code was provided by Mr. Saurabh Dhingra ([github/saurabhd2106](https://github.com/saurabhd2106)) as part of a project during the DevOps & Cloud Computing Bootcamp offered by Saudi Digital Academy.

This is my first project on Azure! I'm an AWS advocator and after trying Azure, I still am an AWS advocator. Maybe even more than before. :)

## Demo

Youtube:

<iframe className="aspect-16/9"  src="https://www.youtube.com/embed/y5rP0JmYzTQ" title="Azure three-tier web app deployment with Terraform" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

Visit my other repository: [terraform-3t-app-with-cicd](https://github.com/aliAljaffer/terraform-3t-app-with-cicd) to see how I integrated a CI/CD pipeline that deploys the resources using Terraform and handles building and pushing the Docker images to Dockerhub, which are in turn used in the Terraform configuration for App Service.

The entire pipeline is powered by this GitHub Actions workflow: [github.com/aliAljaffer/terraform-3t-app-with-cicd/blob/main/.github/workflows/3t-deploy.yml](https://github.com/aliAljaffer/terraform-3t-app-with-cicd/blob/main/.github/workflows/3t-deploy.yml)

## The Problem

The objective was to deploy the application in a secure and scalable way. I decided to spice the project up by using Terraform to manage the deployment of the application. Access to any of the resources (front or backend) had to be restricted to the application gateway ONLY.

## Approach

I began working on resources from the outside-in, as you would. Armed with my VS Code and the [AzureRM](https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs) documentation pages on Terraform Registry, I already knew what I wanted to build from a rough system diagram.

I started out using Container Apps, then quickly switched to App Service for VNet integration and easier subnet isolation.

## Architectural Design

Not shown are monitoring alerts and autoscaling settings. This diagram just covers the core design.

![System Design of the application, showing provisional resources. Not shown are monitoring alerts and autoscaling settings.](https://assets.alialjaffer.com/images/azure-3t-app/sd2.png)

## Key Outcomes

- Autoscales based on CPU and memory usage through Azure Monitor Autoscale settings.

- Monitors CPU, memory, and network usage and sends email alerts when something needs attention.

- Applies the principle of [[cloud/principle-of-least-privilege|least privilege]] to Network Security Groups.

- Isolates the frontend, backend, and database in their own subnets. The database uses private endpoints, and IP restrictions keep the frontend and backend reachable only from the Application Gateway.

- Routes all public access through the Application Gateway using path-based routing between the frontend and backend.

## Challenges

- Container Apps use Container App Environments to isolate containers and let them talk to each other. Those environments take a while to provision, are limited to one subnet, and hit low usage limits on the bootcamp's Azure subscription.

  It felt a waste to create an environment for each of the frontend and backend, so I switched to App Service for autoscaling and VNet integration without the extra layer.

- Application Gateway settings have confusing naming like backend pool, backend setting, etc. I'm more used to AWS' Application Load Balancer and find them way easier to deal with compared to Azure AGW.

- Since I'm provisioning the infra on Terraform, I needed to create my container images such that they accepted environment variables like backend API URL (for the frontend to call) during buildtime. I built an `entrypoint.sh` script which was a hacky way of solving my issue using `find` and `sed` text replacements. I overcomplicated it and could've chose to go the Dockerfile `ARG` route.

## Conclusion

A very frustrating project to work on, mainly due to Azure-specific annoyances but I'm glad it's done! Enjoyed getting to know all the resources and how they work and connect together! For the next version, I [automated the whole deployment with CI/CD pipelines](/case-study/e2e-automated-deployment-azure/).
