FROM node:22-slim

WORKDIR /app

# Install build dependencies for sqlite3 if needed (though prebuilts often work)
# RUN apt-get update && apt-get install -y python3 make g++ && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
RUN npm install --production

COPY . .

# Ensure data and uploads directories exist
RUN mkdir -p data uploads

EXPOSE 5000

# Seed and then start
CMD node seed.js && node index.js
