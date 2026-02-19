FROM node:18-alpine

WORKDIR /app

# install deps
COPY package.json package-lock.json* ./
RUN npm install --production --silent || true

# copy app
COPY . .

ENV PORT=3000
EXPOSE 3000

CMD ["node", "index.js"]
