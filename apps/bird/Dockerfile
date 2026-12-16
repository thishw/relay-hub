FROM node:26-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --omit=dev
COPY . .
ENV PORT=3005
ENV DATA_DIR=/app/data
EXPOSE 3005
VOLUME ["/app/data"]
CMD ["node", "server.js"]
