# syntax=docker/dockerfile:1

FROM ghcr.io/voidzero-dev/vite-plus:latest

RUN sudo apt-get update \
  && sudo apt-get install -y --no-install-recommends \
    curl \
    zsh \
  && sudo apt-get clean -y \
  && sudo rm -rf /var/lib/apt/lists/*

RUN sudo curl -fsSL https://ohmyposh.dev/install.sh | bash
