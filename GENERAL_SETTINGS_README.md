# Загальні налаштування сайту

## Огляд

Створено систему загальних налаштувань для сайту Баскетбольної Федерації України, яка дозволяє адміністраторам керувати:

- Контактними даними в футері
- Блоком "Наші партнери"
- Загальною інформацією про сайт
- SEO налаштуваннями
- Соціальними мережами

## Структура

### 1. Модель бази даних (`SiteSettings`)

```prisma
model SiteSettings {
  id                String   @id @default(cuid())
  siteName          String   @default("Баскетбольна Федерація України")
  siteDescription   String?
  
  // Контактні дані
  contactEmail      String   @default("info@basketball.ua")
  contactPhone      String   @default("+380 44 123 45 67")
  contactAddress    String   @default("м. Київ, вул. Спортивна, 1")
  
  // Соціальні мережі
  facebookUrl       String?
  instagramUrl      String?
  twitterUrl        String?
  
  // Додаткові налаштування
  newsletterEnabled Boolean  @default(true)
  partnersSectionEnabled Boolean @default(true)
  
  // Мета-дані
  metaTitle         String?
  metaDescription   String?
  metaKeywords      String?
  
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt

  @@map("site_settings")
}
```

### 2. Сторінка адміністрації (`/admin/general`)

Сторінка розділена на 4 вкладки:

#### Загальні
- Назва сайту
- Опис сайту
- Включення/виключення розділу новин
- Включення/виключення блоку партнерів

#### Контакти
- Email
- Телефон
- Адреса

#### Соцмережі
- Facebook
- Instagram
- Twitter

#### SEO
- Meta Title
- Meta Description
- Meta Keywords

### 3. Керування партнерами (`/admin/partners`)

Повноцінна система керування партнерами з можливістю:

- Додавання нових партнерів
- Редагування існуючих
- Видалення партнерів
- Керування порядком відображення
- Включення/виключення партнерів

## API Endpoints

### Адміністративні (захищені)

- `GET /api/admin/settings` - отримання налаштувань
- `POST /api/admin/settings` - збереження налаштувань
- `GET /api/admin/partners` - список партнерів
- `POST /api/admin/partners` - створення партнера
- `PUT /api/admin/partners/[id]` - оновлення партнера
- `DELETE /api/admin/partners/[id]` - видалення партнера

### Публічні

- `GET /api/settings` - публічні налаштування для фронтенду

## Інтеграція з фронтендом

### Footer компонент

Оновлено для використання динамічних даних:
- Контактна інформація
- Назва сайту та опис
- Соціальні мережі
- Умовне відображення форми підписки

### Partners компонент

Додано перевірку налаштувань:
- Відображення тільки при `partnersSectionEnabled = true`
- Динамічне завантаження партнерів з бази даних

## Встановлення та налаштування

### 1. Оновлення бази даних

```bash
npx prisma db push
```

### 2. Встановлення залежностей

```bash
npm install @radix-ui/react-switch class-variance-authority
```

### 3. Доступ до адміністрації

Сторінка доступна тільки для користувачів з роллю `ADMIN` за адресою `/admin/general`

## Особливості реалізації

### Безпека
- Всі адміністративні API захищені авторизацією
- Перевірка ролі користувача (тільки ADMIN)
- Валідація обов'язкових полів

### Fallback механізм
- При відсутності налаштувань використовуються дефолтні значення
- При помилках API повертаються дефолтні налаштування
- Graceful degradation для фронтенду

### UX/UI
- Інтуїтивний інтерфейс з вкладками
- Реальний час оновлення даних
- Toast повідомлення про успіх/помилки
- Responsive дизайн

## Майбутні покращення

1. **Кешування** - додати кешування налаштувань для зменшення запитів до БД
2. **Валідація** - розширити валідацію полів (формат email, URL тощо)
3. **Історія змін** - логування змін налаштувань
4. **Backup/restore** - можливість експорту/імпорту налаштувань
5. **Мультимовність** - підтримка різних мов для налаштувань

## Використання

### Для адміністраторів

1. Перейдіть на `/admin/general`
2. Відредагуйте потрібні налаштування
3. Натисніть "Зберегти"

### Для розробників

1. Використовуйте `GET /api/settings` для отримання налаштувань
2. Перевіряйте `partnersSectionEnabled` перед відображенням блоку партнерів
3. Використовуйте `newsletterEnabled` для умовного відображення форми підписки

## Технічні деталі

- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Prisma + SQLite
- **Authentication**: NextAuth.js
- **State Management**: React hooks (useState, useEffect)
- **UI Components**: Radix UI + Custom components
