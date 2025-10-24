# Getting started

This repository is a sample application for users following the getting started guide at https://docs.docker.com/get-started/.

The application is based on the application from the getting started tutorial at https://github.com/docker/getting-started

## Docker

This project includes a `Dockerfile` and a GitHub Actions workflow that builds and publishes a container image to GitHub Container Registry (ghcr.io).

Local build and run

1. Build the image locally:

```powershell
docker build -t getting-started-app:local .
```

2. Run the container:

```powershell
docker run -p 5000:5000 --rm getting-started-app:local
```

Open http://localhost:5000 in your browser.

GitHub Actions

The workflow `.github/workflows/docker-image.yml` runs on pushes to `main` and on pull requests. It will:

- run `npm test`
- build the Docker image
- push the image to GitHub Container Registry as `ghcr.io/<OWNER>/<REPO>:latest` and `ghcr.io/<OWNER>/<REPO>:<sha>`

If you'd prefer Docker Hub instead of ghcr.io, I can add a workflow that pushes to Docker Hub (requires Docker Hub credentials in repository secrets).

For more background, see the Docker getting-started workshop used for these instructions: https://docs.docker.com/get-started/workshop/02_our_app/
