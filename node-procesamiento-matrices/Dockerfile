FROM node:18-alpine

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm ci --only=production

COPY . .

ENV NODE_ENV=production
ENV PORT=3001
# ENV JWT_SECRET

EXPOSE 3001

USER node

CMD ["node", "index.js"]
