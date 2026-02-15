FROM ubuntu:22.04

RUN apt-get update && apt-get install -y nodejs npm && rm -rf /var/lib/apt/lists/*

RUN useradd -m devuser

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN mkdir -p /app/data && chown -R devuser:devuser /app

USER devuser

EXPOSE 3000

CMD ["npm", "start"]