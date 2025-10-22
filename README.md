# LaslesVPN Landing Page

**Описание:**  
Современный и адаптивный лендинг для LaslesVPN, созданный с использованием Tailwind CSS и современных веб-технологий.

---
## Скриншоты приложения

<div align="center">

### Десктопная версия
<div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin: 20px 0;">
  <img src="./src/screenshots/desktop.png" alt=" страница" style="width: 70%; border-radius: 8px;">
</div>

</div>

---

## Возможности

- **Современный дизайн** - Чистый и профессиональный интерфейс для VPN-сервиса
- **Высокая производительность** - Быстрая загрузка и плавные анимации
- **Интуитивная навигация** - Удобный пользовательский интерфейс
- **Выбор тарифа** - Выбор происходит без перезагрузки страницы (useState)
- **Карусель** - Красивое отображение отзывов

---

## Установка и запуск

1. Клонируйте репозиторий:
   ```bash
   git clone https://github.com/TsoyIgorDev/laslesvpn-tailwind.git
   ```

2. Перейдите в папку проекта:
   ```bash
   cd laslesvpn-tailwind
   ```

3. Установите зависимости:
   ```bash
   npm install
   ```

4. Запустите проект в режиме разработки:
   ```bash
   npm run dev
   ```

5. Для сборки продакшн версии:
   ```bash
   npm run build
   ```

Приложение будет доступно по адресу: `http://localhost:5173`

---

## Технологии

- **Vite** - Современный сборщик проектов
- **React** - Библиотека для построения пользовательских интерфейсов
- **Tailwind CSS** - Утилитарный CSS-фреймворк
- **Motion** - Библиотека для плавной анимации JavaScript и React
- **Lucide react** - Библиотека для иконок React

---

## Структура проекта

```
laslesvpn-tailwind/
├── public/
│   ├── screenshots/    # Скриншоты для документации
│   └── ...             # Статические файлы
├── src/
│   ├── components/     # React компоненты
│   ├── assets/         # Изображения и иконки
│   ├── constants/      # Константы приложения
│   ├── sections/       # Секции лендинга
│   └── ...             # Исходный код
├── index.html          # Главный HTML файл
├── tailwind.config.js  # Конфигурация Tailwind
├── vite.config.js      # Конфигурация Vite
└── package.json        # Зависимости проекта
```

---
