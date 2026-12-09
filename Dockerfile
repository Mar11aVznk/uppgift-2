
# 1. Вибираємо Node.js
FROM node:22-alpine

# 2. Створюємо робочу папку
WORKDIR /app

# 3. Копіюємо файли залежностей
COPY package*.json ./

# 4. Встановлюємо залежності
RUN npm ci

# 5. Копіюємо решту проєкту
COPY . .

# 6. Створюємо production build
RUN npm run build

# 7. Вказуємо порт
EXPOSE 3000

# 8. Запускаємо програму
CMD ["npm", "run", "start"]
