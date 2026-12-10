FROM node:26-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --omit=dev
COPY . .
ENV PORT=3003
ENV DATA_DIR=/app/data
EXPOSE 3003
VOLUME ["/app/data"]
CMD ["node", "server.js"]
