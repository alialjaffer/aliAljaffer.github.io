---
body-power-gym:
  name: 'Body & Power Gym: a Website for a Local Gym'
  short-title: Body & Power Gym
  caseStudyId: body-power-gym
  repo: ""
  url: ""
  description: Volunteer-built website for a local gym using Next.js, Docker, and Strapi CMS, with managed, responsive content.
  images:
    - caption: A summary of what leads to a scale down or up - in writing
      alt-text: A summary of what leads to a scale down or up - in writing
      url: https://alialjaffer-website.s3.me-south-1.amazonaws.com/images/body-power-gym/scaling-summary.png
    - caption: Photos from the gym - Legs workout section
      alt-text: ""
      url: https://bodypowergym.s3.me-south-1.amazonaws.com/lowq_half_size_01215_1223fe5826.jpg
    - caption: Photos from the gym - Near the Entrance
      alt-text: ""
      url: https://bodypowergym.s3.me-south-1.amazonaws.com/lowq_half_size_01218_ab4c9d67ee.jpg
    - caption: Photos from the gym - 1st Floor - "The Studio"
      alt-text: ""
      url: https://bodypowergym.s3.me-south-1.amazonaws.com/lowq_half_size_01198_b849ea6b83.jpg
  show: true
  date: "2025-07-01"
  type: "project"
  tags: ["Next.js", "Docker", "AWS", "CI/CD"]
---

## Overview

Body & Power Gym (BAPGYM) is a gym local to the Tarut Island community. It serves hundreds of gym-goers daily and provides weight-lifting stations, free weights, a spa, sauna, studio space, two cardio sections, and more.

I volunteered to create a website and discussed it with the gym owner. After two to three weeks of gathering requirements and getting feedback, I had the gist of what they needed and started working on it.

The project is a frontend (Next.js) and a CMS backend (Strapi) hosted entirely on AWS.

## Demo

Link to demo and architecture overview:

<iframe className="aspect-16/9"  src="https://www.youtube.com/embed/Iisu17KC55k" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## The Problem

The gym's only online presence is through an Instagram account. The prices posted are not up-to-date, nor are the class schedules. As a user of the gym, I decided to take-on the mission of building their website!

One of the requirements was that they needed to manage their own content. I had never worked with a CMS before, so I was holding back on going for it until one day I just started coding it up.

The other requirements included: Pages for offers, subscription plans, and an image gallery.

## Technical Skills Demonstrated

- **AWS Services**: VPC, [[aws/containers-ecs|ECS]] [[aws/compute-fargate|Fargate]], ALB, [[aws/containers-ecr|ECR]], CodeBuild, [[aws/application-integration-eventbridge|EventBridge]], [[aws/management-and-governance-cloudwatch|CloudWatch]], [[aws/compute-lambda|Lambda]], Certificate Manager, RDS, NAT Gateway, Security Groups, IAM, [[aws/management-and-governance-cloudformation|CloudFormation]]
- **[[cloud/containers|Containerization]]**: Docker, multi-stage builds, container orchestration, image optimization
- **CI/CD**: GitHub Actions, CodeBuild, automated testing, webhook integrations
- **Infrastructure**: Network design, load balancing, SSL/TLS configuration, auto-scaling policies
- **Monitoring**: CloudWatch metrics, EventBridge rules, alerting systems, [[cloud/logging|log aggregation]]
- **Security**: Network segmentation, [[cloud/principle-of-least-privilege|least-privilege]] access, encryption in transit, vulnerability scanning
- **DevOps**: [[cloud/infrastructure-as-code|Infrastructure as Code]] (soon!), configuration management, deployment automation, rollback strategies

## Approach

### Pre-Technicalities

I do photography as a hobby, so I did all of the photography shots for the gym, as well! Was a pretty cool experience, but the low-light conditions in the gym were a struggle.

![A quick snap near the upper-body section!](https://bodypowergym.s3.me-south-1.amazonaws.com/lowq_half_size_01208_2474e9b949.jpg)

### Now to the Technical

For the frontend I went with Next.js. It's such an easy-to-work-with framework that can do it all for me. Especially since I knew I needed routing pages and wanted persistent urls for routes.

### The Backend

I went with Strapi because it seemed easy to work with, just looking at the documentation. (And it was.) It also has webhook integration, plugins like i18n, and support for 3 database engines: SQLite, MySQL, and PostgreSQL.

For development, I started with SQLite, as it was lite (heh), local, and easily transferable. For production, I knew I'd switch to MySQL due to my familiarity with it. For file uploads like images and videos, I set up an [[aws/storage-s3|S3]] bucket and used Strapi's `plugins.js` file to configure the upload parameters.

### Isolating Services

For this project, I valued security. All services that should be isolated are in a private subnet of a VPC, with a NAT gateway attached for updates.

### Containers?

I also thought, why not containerize? It helps a lot with the [[cloud/scalability|scalability]] of the website. Website under load? Spin up another instance. Not too busy? Scale down.

I containerized both the frontend and backend. That lets me **cost-optimize** by running the backend on an ECS Fargate _Spot_ instance for discounts up to 70%, and **scale-to-zero** when there's no traffic hitting it. There are only 5 staff members at the gym, so Spot availability isn't a real worry. Decoupling the two definitely paid off.

Unlike the backend instance, the frontend container would be the one always running, and getting **[[aws/management-and-governance-auto-scaling|Auto Scaling]]**, as it'd be the one seeing most of the traffic. I set a `minimum: 1`, `maximum:5`, and a `desired:1` as initial numbers. Thanks to ECS, I can always scale-up or -down in seconds.

### Balancing the Load

To direct traffic to the instances, I used an Application Load Balancer for conditional routing and load balancing. With an `HTTPS:443` listener, I set up a rule to route `admin.bapgym.com` to the backend and everything else (like `bapgym.com`) to the frontend.

I also added an `HTTP:80` listener that redirects traffic to HTTPS, plus a `CNAME` record for both domains pointing to the ALB's DNS name. And voila!

### The Database

After website development, database schema planning, and filling out data, everything worked locally. Time to move the database to AWS. **RDS MySQL** was a breeze to work with.

Like every other service that needed isolation, I put the RDS instance in a private subnet right next to the backend and disabled public accessibility. I added security groups to allow inbound traffic on port 3306 (MySQL) only from the backend. Now the database is locked-in tight.

### Auto Scaling... In/Out?

For the ALB to work, it sends health checks to both instances - basically checking if each one is healthy and ready for traffic. If one is under load, it redirects traffic to another running instance if possible.

Here's the catch: for an ECS service to scale down, it needs inactivity. Health checks keep pinging an endpoint and getting `Response 200 - OK`, so they keep the instance alive... forever. Which defeats the purpose of scaling the backend to zero!

#### The Solution

I built a Lambda function, and setup an EventBridge rule. Every 5 minutes, trigger the Lambda function. Then, the Lambda function would check CloudWatch metrics `RequestCount` and see which of the request in the past time window (5 minutes, currently) where health checks, and which were real requests. If all of the requests were health checks, **I knew to scale down to zero**.

### A Cold-Start

Now, another issue. Once the backend is scaled-down to zero, accessing the Strapi admin dashboard (`admin.bapgym.com`) would result in a `503 Service Temporarily Unavailable`. How would I trigger it to "wake up" in case a staff member needed it?

#### The Solution, Vol. 2

The same lambda function comes to the rescue. This time, we will be counting the number of `HTTPCode_ELB_5XX_Count` responses given by the load balancer. If there are _ANY_ in the past time window (again, 5 minutes), then we know someone (staff, hopefully) tried to get access to the service. **So, we scale-up to 1!**

#### Scaling Overview

![An overview showing a flowchart for scaling either up or down](https://alialjaffer-website.s3.me-south-1.amazonaws.com/images/body-power-gym/scaling.png)

### CI/CD

![General CI/CD Overview showing the two flows: Dev flow, staff flow](https://alialjaffer-website.s3.me-south-1.amazonaws.com/images/body-power-gym/scaling-diagram.png)

#### Content Changes

Webhooks are wonderful. They're basically a way for service A to notify service B that an event happened - in this case, Strapi notifying AWS (somehow).

When a PUBLISH or UNPUBLISH event happens in Strapi, we want the frontend to rebuild itself so new content shows up. One way to do that is with [[aws/networking-api-gateway|API Gateway]] and an endpoint (`/webhook` for example) that triggers a Lambda to rebuild the frontend.

![CI/CD Flow for a Strapi content change by a staff member](https://alialjaffer-website.s3.me-south-1.amazonaws.com/images/body-power-gym/cicd-staff.png)

#### Source Code Changes

The frontend and backend live in two separate GitHub repositories. On push, a GitHub Action builds the new container image and pushes it to Elastic Container Registry (ECR) - basically a repository for container images.

We have two ECR repos: `bapgym/frontend` and `bapgym/backend`. I also set up an EventBridge rule: whenever a PUSH succeeds on either repo, it triggers a Lambda function that forces the ECS service to redeploy so the new changes take effect right away.

![CI/CD Flow for a Source Code change by a developer](https://alialjaffer-website.s3.me-south-1.amazonaws.com/images/body-power-gym/cicd-dev.png)

## Architectural Design

![System Architecture showing the various AWS services used to build the project](https://alialjaffer-website.s3.me-south-1.amazonaws.com/images/body-power-gym/system-architecture.png)

## Key Outcomes

- **Multi-tier AWS architecture**: Built a VPC with public and private subnets across 2 AZs, a NAT Gateway, and an Internet Gateway. The frontend stayed at 99.9% uptime, with brief cold starts only on the backend.

- **Secure networking**: ECS services and the RDS database live in private subnets with least-privilege security groups, using a NAT Gateway for outbound traffic. Nothing talks to the database directly from the internet.

- **Auto scaling**: Containers, an ALB, and ECS Auto Scaling spin up extra frontend tasks when traffic picks up and shrink back down when it's quiet.

- **Automated Scale-to-Zero**: Running the backend on Fargate Spot and scaling it to zero keeps hosting costs way down.

- **CI/CD pipeline**: GitHub Actions, AWS CodeBuild, ECR, and ECS handle deploys automatically from Git pushes and Strapi webhooks. That gave me zero-downtime deploys and cut manual steps by 95%.

## Challenges

- **The Network**: Mapping out the network, setting up security groups, and keeping track of which service A can access service B was a lot! Thankfully, it all ended up working, but I did struggle. Shoutout to `StackOverflow` and the AWS subreddit.

- **Container size optimization**: My final container backend size was 2.64GB which was huge, in container terms. I managed to lower it down to 1.4GB using multi-stage builds and optimized base images for the apps I'm using. I realize even 1.4GB is large, I just couldn't lower it even more without removing essential parts of the app. Still, that's a **46%** reduction in size!
  - UPDATE 2/7/2025: I finally figured out what was causing the image bloat and got it down to 47MB! It was the `output` method on my `NextConfig` that was including _all_ the libraries, even the unused ones. I cleaned up the `package.json` and ran `depcheck` to make sure all the included packages are actually in-use.

## Conclusion

This has been the most fun I had so far in a project. It had everything: web developing a website, working with a backend, containerization, cloud deployment, security, networking, automation, monitoring, and even PHOTOGRAPHY/VIDEOGRAPHY. It has truly been an experience and I'm so glad I learned so much working on it! Now, to re-do the project using Infrastructure as Code! 😊
