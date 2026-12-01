# The asset tools used for 3D and film work: Blender (Cycles on the processor), ffmpeg, ImageMagick, glTF-Transform.
# Build once:  docker build -t asap-tools:1 tools/immersive
# Use:         docker run --rm -v "$PWD":/w asap-tools:1 blender -b -P /w/src/<script>.py -- <arguments>
# Files it writes are owned by root: copy them out with cp, remove them with `docker run ... rm`.
FROM debian:bookworm-slim
ARG BLENDER_VERSION=4.5.17
RUN apt-get update && apt-get install -y --no-install-recommends \
      ca-certificates curl xz-utils ffmpeg imagemagick \
      libx11-6 libxi6 libxxf86vm1 libxfixes3 libxrender1 libxkbcommon0 libsm6 libgl1 libegl1 libglu1-mesa \
      nodejs npm \
 && rm -rf /var/lib/apt/lists/*
RUN curl -fsSL "https://download.blender.org/release/Blender${BLENDER_VERSION%.*}/blender-${BLENDER_VERSION}-linux-x64.tar.xz" \
      | tar -xJ -C /opt \
 && ln -s /opt/blender-${BLENDER_VERSION}-linux-x64/blender /usr/local/bin/blender
RUN npm install -g @gltf-transform/cli@4.1.1 && npm cache clean --force
WORKDIR /work
ENTRYPOINT []
