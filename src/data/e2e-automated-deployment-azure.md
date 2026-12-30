---
e2e-automated-deployment-azure:
  name: End-to-End Automated App Deployment on Azure
  short-title: "E2E Deployment on Azure"
  caseStudyId: e2e-automated-deployment-azure
  description: A fully automated approach with CI/CD pipelines and monitoring to deploy a three-tier application
  repo: "https://github.com/aliAljaffer/e2e-automated-deployment-azure-app"
  url: ""
  images:
    - caption: ""
      alt-text: ""
      url: ""
  show: true
  date: "2025-10-08"
  type: "project"
  tags: ["Azure", "CI/CD", "Terraform", "Ansible"]
---

## Overview

This is an improvement from the first project, [Azure Three-tier E-commerce App](/case-study/azure-3t-app/), where deployment is fully automated using CI/CD principles and pipelines. Visit the repository: [aliAljaffer/e2e-automated-deployment-azure-app](https://github.com/aliAljaffer/e2e-automated-deployment-azure-app/tree/main)

## Demo

No demo, but I did create videos to help other teams implement a similar solution. It's a pretty lengthy one.

### devops week5 day5 PART 1: EXTRA assignment - building infrastructure with Terraform using modules

<iframe className="aspect-16/9"  src="https://www.youtube.com/embed/RI0ltdZAduY" title="Building infrastructure with Terraform modules, part 1" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

### devops week5 day5 PART 2: EXTRA assignment - building infrastructure with Terraform using modules

<iframe className="aspect-16/9"  src="https://www.youtube.com/embed/lrWJ69lk2Rg" title="Building infrastructure with Terraform modules, part 2" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

### devops week5 day5 PART 3: EXTRA assignment - building infrastructure with Terraform using modules

<iframe className="aspect-16/9"  src="https://www.youtube.com/embed/dcckcMC6nko" title="Building infrastructure with Terraform modules, part 3" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

### devops week5 day5 PART 4: EXTRA assignment - building infrastructure with Terraform using modules

<iframe className="aspect-16/9"  src="https://www.youtube.com/embed/BuIeE5QwKoY" title="Building infrastructure with Terraform modules, part 4" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## The Problem

> You are a team tasked with migrating a legacy app from a single on-prem VM to Azure because the old setup failed on scalibility, availability, and security. Right now, infra provisioning and code deploys are manual. Your job is to design, automate, and prove a production-style 3-tier architecture on Azure.

This should be a fun one!

## Approach

For the application, we'll host it as a containerized Azure Web App. It gives us a simple way to deploy, version, and scale our [[cloud/containers|containers]]. The database will be Azure SQL (MSSQL), another managed service. We'll also add a VM in the same Virtual Network for testing. Using an Application Gateway with path-based routing, we'll block direct public access to the app and only allow traffic through the App Gateway public IP.

In another Virtual Network, we'll deploy a VM hosting a SonarQube server, to run code scanning and analysis in our CI/CD pipelines. Monitoring will be done via Application Insights and Alerts. This includes the monitoring for autoscaling the web app. To access the Azure subscription from CI/CD pipelines, we'll use a Service Principal.

## Architectural Design

### Main System

![The Azure system design: a main network with one subnet per tier, and a second network for SonarQube](https://assets.alialjaffer.com/images/e2e-automated-deployment-azure/system-design.png)

The diagram shows the proposed system along with the resources we'll use. Each tier of the application will be in its own subnet, with strict Network Security Group rules for Inbound and Outbound connections.

### Different Pipelines

![The steps of the four workflows: SonarQube VM, frontend, backend and Azure resources](https://assets.alialjaffer.com/images/e2e-automated-deployment-azure/workflows.png)

The four different workflows we'll use. None of these run on push events, rather on `workflow_call` by the master workflow that we'll look at next.

### CI/CD - Master Workflow

![The master workflow checks what a push changed and starts only the pipelines that it needs](https://assets.alialjaffer.com/images/e2e-automated-deployment-azure/master-workflow.png)

First time implementing this pattern. Makes sense and is actually efficient. Will defenitely be using this approach in my future projects.

## My Role

As Team Lead and Scrum Master, I led a team of 5 DevOps Engineers through the project. My responsibilities included:

- **System Architecture Design**: Designed the three-tier architecture, network topology, and CI/CD pipeline structure
- **Master Workflow Implementation**: Built the orchestrator workflow that only triggers the pipelines needed for what changed
- **Ansible Integration**: Moved SonarQube setup from cloud-init scripts to Ansible, with idempotent password handling and token generation
- **Team Coordination**: Ran meetings, kept deadlines, split tasks on Trello, and reviewed PRs
- **Technical Implementation**: Worked alongside the team on the trickier parts like workflow orchestration, secrets handling, and Terraform automation

## Implementation Details

### Containerization

I containerized both apps with multi-stage Docker builds to keep image sizes down:

**Frontend (React + Vite)**: Multi-stage build using Node.js Alpine to build and Nginx Alpine to serve. It injects env vars at runtime so we don't have to rebuild the image for every environment, includes health checks, and runs on port 80.

**Backend (Java Spring Boot)**: Multi-stage build using Maven (with dependency caching) and Eclipse Temurin JRE for runtime. Exposes port 8080 with built-in health checks.

Both images get tagged with commit hashes and pushed to DockerHub, so rolling back is just pointing to an earlier hash.

### [[cloud/infrastructure-as-code|Infrastructure as Code]] - Terraform Modules

We split the Terraform setup into 10 modules so changes stay isolated and easy to reuse across projects:

```bash
terraform-all/
├── azure/
│   ├── appgw/          # Application Gateway with WAF
│   ├── appservice/     # Frontend & Backend Web Apps
│   ├── db/             # Azure SQL Database
│   ├── monitoring/     # Application Insights & Alerts
│   ├── nsg/            # Network Security Groups
│   ├── privatedns/     # Private DNS Zones
│   ├── resourcegroup/  # Resource Group
│   ├── subnet/         # Subnet Configuration
│   ├── vm/             # Test VM
│   └── vnet/           # Virtual Network
└── main.tf
```

### CI/CD Pipeline Architecture

Four workflows sit under a master orchestrator:

1. **Master Workflow**: Checks changed paths and triggers only the workflows that need to run
2. **SonarQube Workflow**: Provisions the SonarQube VM via Terraform and configures it with Ansible
3. **Frontend/Backend Workflows**: Build, test, scan code, and push Docker images with commit-hash tags
4. **Infrastructure Workflow**: Updates Azure infrastructure with the new image tags

**Pipeline Efficiency**: A backend-only change won't rebuild the frontend or re-run Terraform unless Terraform files changed. That saved us a lot of build time and runner minutes.

### Configuration Management with Ansible

The Ansible playbook (`configure-sonarqube.yml`) configures SonarQube automatically after each deploy:

- **Idempotency**: Checks if the password is already changed before trying to change it
- **Retry Logic**: Waits up to 45 attempts for SonarQube's Docker container to finish booting
- **Token Management**: Revokes existing tokens before generating new ones to avoid conflicts
- **Security**: Uses `no_log: true` for sensitive tasks
- **Validation**: Tests generated tokens before saving them

No more manual SonarQube setup after every deploy! saved us time

### Network Security

Each tier gets its own subnet with dedicated NSGs:

- **Frontend Subnet**: Only accepts traffic from Application Gateway
- **Backend Subnet**: Only accepts traffic from Application Gateway
- **Database Subnet**: Isolated, only reachable via Private Endpoints
- **VM Subnet**: SSH access for testing
- **Endpoint Subnet**: Hosts Private Endpoints for App Services
- **Application Gateway Subnet**: Only public-facing component

Private DNS zones let App Services resolve private endpoint addresses internally, so database traffic stays inside the VNet and off the public internet.

## Key Outcomes

**Fully Automated Infrastructure Deployment**: Full deployment finishes in under 20 minutes with Terraform and GitHub Actions! We can tear everything down and recreate it with `terraform destroy` and a single push to `main` (orrrr PR merge). Everything lives in version-controlled Terraform reviewed via PRs.

**Faster CI/CD Pipeline**: The master workflow dropped average pipeline runtime by ~60% compared to running every workflow on each push. (Yup, we checked) Path filters keep it from rebuilding or redeploying stuff that didn't change.

**Tighter Security**: Zero direct public access to compute resources or the database. All traffic comes through Application Gateway with WAF v2 (OWASP 3.2 rules) and path-based routing, and Private Endpoints keep DB connections inside the VNet.

**Commit-Based Versioning**: Docker images are tagged with commit hashes (`fe-a1b2c3d`, `be-a1b2c3d`). If a deploy breaks, we can just point back to the previous working commit hash.

**Automated Code Quality Gates**: SonarQube runs in the pipeline and checks code quality and security issues before deploy. If a quality gate fails, the pipeline stops before bad code reaches prod.

**Monitoring and Auto-scaling**: Application Insights tracks app health, metrics, and custom events. Terraform-managed auto-scaling rules scale App Service plans on CPU usage when traffic spikes.

**Team Collaboration**: Trello for tasks, GitHub Issues for user stories, and PR reviews on a protected `main` branch let all 6 of us work in parallel without stepping on each other.

## Challenges

**Master Workflow Orchestration**: Getting the reusable workflows to talk to each other was the hardest part. Passing outputs, handling conditional runs, inheriting secrets, and getting job dependencies right took around 100 workflow runs to nail down.

**Solution**: We used `needs.*.result` and `contains()` to handle all three workflow states (`success`, `failure`, `skipped`). Data passes through `workflow_call` inputs/outputs, and secrets pass through with `secrets: inherit`.

**Application Gateway 403 Errors**: After provisioning the App Gateway, we kept hitting 403 errors with almost no useful logs. Turned out to be conflicting HTTP (80) and HTTPS (443) listeners plus bad backend pool health probe settings.

**Solution**: I removed HTTPS first to isolate the problem, then pointed the health probes at the actual endpoints (`/health` for backend, `/` for frontend). Changing and testing one thing at a time made the root cause obvious.

**Ansible Idempotency for SonarQube**: The SonarQube container takes 2-4 minutes to start, and running the playbook twice broke because the default password no longer worked after the first run.

**Solution**: Check first, act second: try the new password, fall back to the default if it fails, and only change it when needed. Add 45 retries with 10-second delays for startup, and now the playbook runs safely every time.

**Database Private Endpoint DNS Resolution**: App Services couldn't resolve the private endpoint DNS names for the Azure SQL Database for some reason, which caused connection timeouts. The Private DNS Zone was misconfigured and missing VNet links.

**Solution**: Created Private DNS Zones for `privatelink.database.windows.net`, linked them to the VNet, and configured App Service VNet integration to use the zone so all DB traffic stayed inside the VNet.

**Terraform State Management in CI/CD**: Multiple people triggering workflows at the same time risked state lock conflicts, and the state file holds sensitive values.

**Solution**: Moved Terraform state to an Azure Storage Account backend with state locking enabled, and used local workspaces while testing so we stopped colliding.

## What Could Improve

- HTTPS/TLS termination
- Database backup strategy
- Secrets management

## Conclusion

We went from a manual single-VM setup to a fully automated three-tier Azure deployment with Terraform, Ansible, containers, SonarQube, and a master CI/CD workflow.

Leading a team of 6 through this in one week taught me a lot about coordinating people, handling gnarly GitHub Actions dependencies, and making fast architecture calls under a tight deadline. We adapted as things broke and shipped the whole thing on time. Super proud of them!!
