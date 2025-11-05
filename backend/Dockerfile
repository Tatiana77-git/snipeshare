FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install
COPY . .

EXPOSE 3002

RUN chmod -R 755 /app/node_modules/.bin

CMD ["npm", "run", "dev"]
