# 1. Lightweight official Node.js image
FROM node:20-alpine

# 2. Set working directory inside the container
WORKDIR /app

# 3. Copy server code into the container
COPY server.js .

# 4. Document port 3000
EXPOSE 3000

# 5. Start the Node server
CMD ["node", "server.js"]
