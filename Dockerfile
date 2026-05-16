FROM node:18-alpine
WORKDIR /usr/src/app

# keep package files first for better caching
COPY package.json package-lock.json* ./
RUN npm ci --only=production || npm install --production

COPY . .

EXPOSE 3000
ENV NODE_ENV=production
CMD ["node", "server.js"]
