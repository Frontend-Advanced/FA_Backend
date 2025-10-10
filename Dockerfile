FROM node:20

RUN apt-get update && apt-get install -y netcat-openbsd
RUN corepack enable

WORKDIR /usr/src/app

COPY package*.json yarn.lock ./
RUN yarn install --frozen-lockfile

COPY . .

RUN npx prisma generate

EXPOSE 3000

CMD sh -c "\
  until nc -z postgres 5432; do echo '⏳ Waiting for DB...'; sleep 1; done && \
  echo '✅ DB is up! Running Prisma push & seed...' && \
  npx prisma db push && \
  yarn seed && \
  yarn start:dev"
