FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5173
# O --host expõe o servidor do Vite para fora do contêiner
CMD ["npm", "run", "dev", "--", "--host"]