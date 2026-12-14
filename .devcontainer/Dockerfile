# syntax=docker/dockerfile:1

FROM ghcr.io/voidzero-dev/vite-plus:latest

RUN sudo apt-get update \
  && sudo apt-get install -y --no-install-recommends \
    curl \
    unzip \
    zsh \
  && sudo apt-get clean -y \
  && sudo rm -rf /var/lib/apt/lists/*

RUN sudo curl -fsSL https://ohmyposh.dev/install.sh \
  | sudo bash -s -- -d /usr/local/bin

COPY .devcontainer/theme.omp.json /usr/local/share/theme.omp.json

RUN echo 'eval "$(oh-my-posh init zsh --config '\''/usr/local/share/theme.omp.json'\'')"' >> ~/.zshrc

RUN zsh -c "source ~/.zshrc"
