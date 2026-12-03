FROM debian:bullseye-slim

# Fix for Debian Bullseye EOL 404 errors
RUN echo "deb http://archive.debian.org/debian bullseye main" > /etc/apt/sources.list && \
    echo "deb http://archive.debian.org/debian-security bullseye-security main" >> /etc/apt/sources.list && \
    apt-get update -o Acquire::Check-Valid-Until=false && \
    apt-get install -y --no-install-recommends \
    ca-certificates curl unzip bash \
    && rm -rf /var/lib/apt/lists/*

# Install Litestream
RUN curl -L https://github.com/benbjohnson/litestream/releases/download/v0.3.9/litestream-v0.3.9-linux-amd64.tar.gz -o /tmp/litestream.tar.gz \
    && tar -C /usr/local/bin -xzf /tmp/litestream.tar.gz \
    && chmod +x /usr/local/bin/litestream \
    && rm /tmp/litestream.tar.gz

# 👇 DOWNLOAD POCKETBASE V0.23.9 DIRECTLY DURING BUILD 👇
# ADDED: mkdir -p /pb to prevent the "No such file or directory" error
RUN mkdir -p /pb && \
    curl -L https://github.com/pocketbase/pocketbase/releases/download/v0.23.9/pocketbase_0.23.9_linux_amd64.zip -o /tmp/pb.zip \
    && unzip /tmp/pb.zip -d /tmp/pb \
    && mv /tmp/pb/pocketbase /pb/pocketbase \
    && chmod +x /pb/pocketbase \
    && rm -rf /tmp/pb /tmp/pb.zip

# Copy hooks
COPY pb_hooks /pb/pb_hooks

# Copy Litestream config and startup script
COPY litestream.yml /etc/litestream.yml
COPY run.sh /pb/run.sh
RUN chmod +x /pb/run.sh

EXPOSE 8090
CMD ["/pb/run.sh"]
