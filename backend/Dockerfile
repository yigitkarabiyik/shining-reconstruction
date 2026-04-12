FROM node:22-bookworm-slim

WORKDIR /app

# Install build dependencies for better-sqlite3
RUN apt-get update && apt-get install -y \
    python3 \
    make \
    g++ \
    sqlite3 \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
# better-sqlite3 usually works better on Debian-based images
RUN npm install

COPY . .

# Ensure data and uploads directories exist
RUN mkdir -p data uploads

EXPOSE 5000

# Seed and start
CMD ["sh", "-c", "node seed.js && node index.js"]
