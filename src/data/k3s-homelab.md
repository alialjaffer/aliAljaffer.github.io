---
k3s-homelab:
  name: Building a K3s Kubernetes Homelab
  short-title: K3s Homelab
  caseStudyId: k3s-homelab
  description: Documenting my homelabbing journey with k3s, from one secondhand laptop to a cluster I rely on.
  repo: "https://github.com/aliAljaffer/homelab"
  url: ""
  images:
  show: true
  date: "2026-03-11"
  type: "blog"
  tags: ["Kubernetes", "Homelab", "Networking", "Automation"]
---

**NOTE:** This post is out of date! The cluster's moved way past `k3s` since this was written. Check out [the up-to-date homelab post](/case-study/homelab/) for where things stand now. Keeping this one up for archival reasons :)

## Overview

This is a project I wanted to work on for some time now. Creating my own Kubernetes cluster, starting with `k3s` and moving onto `kubeadm` later! To start with my first node and control plane, I'm using a Macbook Pro Mid-2012 system with Ubuntu 24.04 installed. As of November 1st, 2025, it has 2GB RAM and a 500GB HDD.

The end-goal is to add a few more nodes and use this cluster to learn K8s networking, Persistent Volumes, and Cluster administration. And to also use Pi-Hole ;)

Why `k3s`? It's not as resource-heavy as other cluster managers. Lightweight enough to run on a Raspberry Pi. But as soon as I upgrade the RAM, I'll probably move to `MicroK8s`

## Nodes

- Control Plane: Macbook Pro, Mid-2012
  - OS: Ubuntu 24.04
  - RAM: 2GB ~Upgraded~> 16GB DDR3
  - Storage: 500GB HDD ~Upgraded~> 240GB SSD
  - CPU: Some Intel i5 2.5Ghz
- GPU Node: Custom-Built PC
  - OS: Fedora Workstation 43
  - RAM: 32GB
  - Storage: 3x 2TB NVMe
  - CPU: AMD Ryzen 7 7800x3D
  - GPU: RTX 4070 Ti Super

## Running Deployments

- [Pi-hole](https://pi-hole.net/)
- [Nvidia Runtime Class](https://developer.nvidia.com/container-runtime) for MLOps workloads, still needs testing
- [MetalLB](https://metallb.io/): To give LoadBalancer services a Private IP address on my network
- [Prometheus](https://prometheus.io/) + [Grafana](https://grafana.com/): Metrics and monitoring dashboards for the cluster
- Git Runners with [Action Runner Controller (ARC)](https://github.com/actions/actions-runner-controller): Now I can access private IPs on my network thanks to self-hosting the runners!
- [Catus Locatus](https://team4.tuwaiqtracker.com/) App
- [ArgoCD](https://argo-cd.readthedocs.io/en/stable/getting_started/)
- [Velero](https://github.com/vmware-tanzu/velero/releases/tag/v1.18.0): Cluster backups to AWS [[aws/storage-s3|S3]]
- [ExternalDNS](https://kubernetes-sigs.github.io/external-dns/latest/): Manages my AWS [[aws/networking-route53|Route53]] DNS by adding subdomains I specify in my Ingress objects.
- [Cert-Manager](https://cert-manager.io/docs/): Manages my SSL certificates for mTLS communication in the cluster

## YAML Manifests

Manifests I use can be found in here: https://github.com/aliAljaffer/homelab

## Photo updates

### UPDATES Mar. 10, 2026

#### Cert Manager + ExternalDNS in Action

![Three ingresses with their own domain names, and Grafana answering over HTTPS](https://assets.alialjaffer.com/images/homelab/certmanager.png)

All my ingresses:

- Get a Private IP (Thanks to **MetalLB**)
- Are assigned a DNS record on my domain (Thanks to **ExternalDNS**)
- Get SSL certificates and communicate over HTTPS (Thanks to **cert-manager**)

Accessing my applications becomes easier!

### UPDATES Nov. 17, 2025

#### A new toy in town: ArgoCD

![ArgoCD showing Catus Locatus healthy and synced, with its services and pods](https://assets.alialjaffer.com/images/homelab/argocd.png)

![Five applications in ArgoCD, all healthy and synced](https://assets.alialjaffer.com/images/homelab/argocd2.png)

We're up and functional! Really enjoyed getting to know this tool and I can immediately feel the benefits of it.

### UPDATES Nov. 8, 2025

#### Self-hosted GitHub Action Runners!

![A GitHub Actions job for this website, running on a pod in the cluster](https://assets.alialjaffer.com/images/homelab/runner.png)

Ran my first workflow to build and deploy THIS website on a Kubernetes pod! :)

#### RAM upgrade! 2GB -> 16GB

![Grafana after the upgrade: memory usage at 10.9%](https://assets.alialjaffer.com/images/homelab/after-ram-upgrade.png)

### UPDATES Nov. 6, 2025

#### New node!

![Both nodes ready, the new one tainted for GPU workloads](https://assets.alialjaffer.com/images/homelab/updated.png)

- New node specs:
  - `OS`: Fedora Workstation 43
  - `CPU`: AMD 7800x3D
  - `Memory`: 32GB
  - `GPU`: RTX 4070 Ti Super
  - Tainted with `gpu=nvidia` to run exclusively for ML workloads
- Prometheus + Grafana Monitoring stack with External IP using MetalLB for Grafana
- Pi-hole now runs its service as `NodePort`

#### Grafana Control Plane Monitoring

![CPU, memory, disk and temperature of the control plane in Grafana](https://assets.alialjaffer.com/images/homelab/k3s-grafana.png)

### UPDATES Nov. 5, 2025

#### Pi-Hole

![Pi-hole running on the cluster, with 18.9% of queries blocked](https://assets.alialjaffer.com/images/homelab/pihole.png)

#### Upgrades

##### Before SSD upgrade

![Inside the MacBook Pro with its old hard drive](https://assets.alialjaffer.com/images/homelab/pre.jpeg)

##### After: SSD upgraded, thermal paste changed

![Inside the MacBook Pro with the new Kingston SSD](https://assets.alialjaffer.com/images/homelab/post.jpeg)

#### Cluster is ready! 😊

![The MacBook Pro as a ready control plane](https://assets.alialjaffer.com/images/homelab/l.jpeg)

## Text Updates

`2026-03-10`: (`dns`) I installed ExternalDNS and Cert Manager - now my apps are managed under my domain with TLS :)

`2025-11-08`: (`ram`) Ram arrived, works wonderfully!

`2025-11-07`: (`nodes`) Added new Node running Fedora, 32GB RAM, AMD 7800x3D, and RTX 4070 Ti Super for ML workloads (tainted)

`2025-11-06`: (`pihole`) Pi-Hole is running and blocking! :)

`2025-11-05`: (`os`) Purchased a Kingston 240GB SSD off Amazon, installed Ubuntu 24.04 LTS!

`2025-11-01`: (`ram`) Well. One of the RAM sticks is causing the system to crash on boot. Time for new ones. Ordered 2x8GB DDR3 sticks.

`2025-11-01`: (`start`) Journey starts! Acquired this old Macbook from my sister. i5 2.5Ghz, 4GB RAM, and a WD Blue 500GB HDD.
