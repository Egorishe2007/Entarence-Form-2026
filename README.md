# Test Project

Тестовое задание — экран авторизации с 2FA и моками API.

## Технологии

* React
* Vite
* JavaScript
* React Query
* Lucide React

---

# Установка проекта

## 1. Установить Node.js

Скачать и установить LTS версию:

* [https://nodejs.org/](https://nodejs.org/)

Проверить установку:

```bash
node -v
npm -v
```

---

# Установка зависимостей

Открыть терминал в папке проекта и выполнить:

```bash
npm install
```

Будут установлены все зависимости из `package.json`, включая:

* react
* react-dom
* vite
* @tanstack/react-query
* lucide-react

Все пакеты автоматически появятся в папке:

```bash
node_modules
```

---

# Запуск проекта

```bash
npm run dev
```

После запуска проект будет доступен по адресу:

```bash
http://localhost:5173
```

---

# Тестовые данные

## Авторизация

```bash
Email: test@test.com
Password: 123456
```

---

# 2FA коды

## Успешный код

```bash
131311
```

## Код с ошибкой

Любой другой код.

## Истёкший код

```bash
000000
```

---

# Возможности

* Экран авторизации
* Экран двухфакторной аутентификации (2FA)
* Mock API
* Обработка ошибок
* Invalid code state
* Expired code state
* Disabled button state
* Responsive layout

---

# Структура проекта

```bash
src/
 ├── App.jsx
 ├── App.css
 ├── main.jsx
```

---

# Docker (опционально)

## Сборка

```bash
docker compose up
```

---

# Автор

Тестовое задание выполнено на React + Vite.
