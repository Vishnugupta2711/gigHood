FROM node:24-alpine

WORKDIR /app

# Run as the image's unprivileged node user; .next is pre-created so the compose volume inherits that ownership
RUN chown node:node /app
USER node

COPY --chown=node:node package*.json ./
RUN npm ci

COPY --chown=node:node . .
RUN mkdir -p .next

EXPOSE 3000

CMD ["npm", "run", "dev", "--", "--hostname", "0.0.0.0", "--port", "3000"]
