# n8n/Dockerfile
FROM n8nio/n8n:latest


USER root
# Install bash for debugging and ensure n8n home dir exists
RUN apk add --no-cache bash

# Set timezone for cron/schedules
ENV GENERIC_TIMEZONE=America/Denver

# Fix permissions at runtime, then start n8n
ENTRYPOINT ["/bin/sh", "-c", "chown -R node:node /home/node/.n8n && exec n8n"]
