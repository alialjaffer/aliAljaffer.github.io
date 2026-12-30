---
deployment-strategies:
  name: Zero-Downtime Deployment Strategies
  short-title: "Zero-Downtime Deployments"
  caseStudyId: deployment-strategies
  description: Rolling updates, canary and blue/green deployments on Kubernetes. How each one works, what it costs, and when to use it.
  repo: ""
  url: ""
  images:
  show: true
  date: "2026-02-28"
  updated: "2026-12-30"
  type: "blog"
  tags: ["Kubernetes", "CI/CD"]
---

Three [[gcp/deployment-strategies|deployment strategies]] release a new version without downtime. A **rolling update** replaces the pods a few at a time. A **canary** gives the new version to a small part of the users first. **Blue/green** runs both versions side by side and switches everyone at once.

In the video, I go through examples of each, then show them on a custom Kubernetes dashboard that talks to a `minikube` cluster. Feel free to contact me with any questions!

## Video

In Arabic:

<iframe className="aspect-16/9"  src="https://www.youtube.com/embed/yYxxVzjvcms" title="Zero-downtime deployments: rolling updates, canary, blue/green (Arabic)" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

![The dashboard demonstrating Rolling Updates](https://raw.githubusercontent.com/aliAljaffer/app-deployments/refs/heads/main/dashboard-image.png)

## Rolling Update

This is what a Kubernetes `Deployment` does by default. New pods start, and old ones stop once the new ones are ready. Two settings control the speed:

- `maxSurge`: how many extra pods can run during the update.
- `maxUnavailable`: how many pods can be missing during the update.

Both are 25% unless you change them. If the new version is bad, `kubectl rollout undo` goes back to the one before it.

For a while, both versions answer requests, so they have to work with the same database and the same API.

## Canary

The new version gets its own small `Deployment` next to the old one, and a `Service` that selects both. With one new pod and nine old ones, about 10% of the requests go to the new version.

If the errors and response times look good, add more new pods and remove old ones. If not, delete the canary, and most of the users never noticed.

## Blue/Green

Blue is the live version, green is the new one, and both run at full size. You test green while nobody uses it, then change the selector of the `Service` from blue to green. To go back, change it again.

The price is running everything twice until you remove blue.

## Which One?

| Strategy       | Extra pods | Going back             | Good for                           |
| -------------- | ---------- | ---------------------- | ---------------------------------- |
| Rolling update | A few      | Another rollout        | Most releases                      |
| Canary         | A few      | Remove the canary      | Risky changes, with good metrics   |
| Blue/green     | Double     | Switch the `Service`   | Versions that cannot run together  |

All of them need a working `readinessProbe`. Without it, Kubernetes sends requests to pods that are still starting.

## Try It

- [The drawing from the video, in Excalidraw](https://excalidraw.com/#json=IFSo0h9d64vxWMyOo_ztN,ENr1Mtx_44kgoXKHc5befw)
- [The dashboard and the manifests, on GitHub](https://github.com/aliAljaffer/app-deployments)
- Also on Kubernetes: [scaling workers from a queue with KEDA](/case-study/keda/)
