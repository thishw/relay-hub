FROM node:26-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --omit=dev
COPY . .
ENV PORT=3004
EXPOSE 3004
CMD ["node", "server.js"]
