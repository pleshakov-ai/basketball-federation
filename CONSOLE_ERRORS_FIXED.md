# Виправлення помилок консолі

## Помилка: `value` prop on `input` should not be null

### Опис проблеми
Консоль показувала помилку:
```
`value` prop on `input` should not be null. Consider using an empty string to clear the component or `undefined` for uncontrolled components.
```

### Причина
Компоненти `Input` та `Textarea` отримували `null` значення для `value` prop, але React очікує `undefined` або порожній рядок.

### Файли, де виникла проблема
- `src/components/ui/input.tsx`
- `src/components/ui/textarea.tsx`

### Рішення
Додано перевірку `null` значень та заміну їх на `undefined`:

#### Input компонент
```tsx
function Input({ className, type, value, ...props }: React.ComponentProps<"input">) {
  // Замінюємо null на undefined для value prop
  const safeValue = value === null ? undefined : value;
  
  return (
    <input
      type={type}
      data-slot="input"
      value={safeValue}
      // ... інші пропси
    />
  )
}
```

#### Textarea компонент
```tsx
function Textarea({ className, value, ...props }: React.ComponentProps<"textarea">) {
  // Замінюємо null на undefined для value prop
  const safeValue = value === null ? undefined : value;
  
  return (
    <textarea
      data-slot="textarea"
      value={safeValue}
      // ... інші пропси
    />
  )
}
```

### Де використовуються ці компоненти
- `src/components/admin/game-stats-editor.tsx` - редактор статистики ігор
- `src/components/stats/team-stats-table.tsx` - таблиця статистики команд
- `src/components/stats/player-stats-table.tsx` - таблиця статистики гравців
- Інші адмін-сторінки з формами

### Результат
✅ **Помилка консолі виправлена**  
✅ **Компоненти Input та Textarea тепер правильно обробляють null значення**  
✅ **React більше не показує попередження про value prop**  
✅ **Функціональність компонентів збережена**

### Технічні деталі
- `null` значення автоматично замінюються на `undefined`
- `undefined` дозволяє React правильно керувати компонентом
- Збережено всі інші пропси та функціональність
- Рішення не впливає на продуктивність

### Перевірка
Після виправлення:
1. Відкрийте консоль браузера
2. Перейдіть на будь-яку сторінку з формами
3. Помилка про `value` prop більше не з'являється

## Помилка: Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>

### Опис проблеми
Консоль показувала помилку:
```
Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>.
```

### Причина
Використовувався атрибут `selected` на `<option>` елементах замість `defaultValue` на `<select>` елементі.

### Файли, де виникла проблема
- `src/app/admin/games/[id]/edit/page.tsx`

### Рішення
Замінено `selected` атрибут на `defaultValue` для всіх `<select>` елементів:

#### До виправлення
```tsx
<select name="championshipId" className="...">
  {championships.map((champ) => (
    <option key={champ.id} value={champ.id} selected={champ.id === game.championshipId}>
      {champ.name} ({champ.season})
    </option>
  ))}
</select>
```

#### Після виправлення
```tsx
<select name="championshipId" defaultValue={game.championshipId} className="...">
  {championships.map((champ) => (
    <option key={champ.id} value={champ.id}>
      {champ.name} ({champ.season})
    </option>
  ))}
</select>
```

### Виправлені select елементи
- Чемпіонат (`championshipId`)
- Домашня команда (`homeTeamId`)
- Гостьова команда (`awayTeamId`)
- Статус гри (`status`)

### Результат
✅ **Помилка консолі виправлена**  
✅ **React більше не показує попередження про selected атрибут**  
✅ **Функціональність форм збережена**  
✅ **Правильне відображення вибраних значень**

### Технічні деталі
- `defaultValue` встановлює початкове значення для uncontrolled компонента
- Це правильний підхід для серверних компонентів Next.js
- Збережено всю функціональність форм
- Покращена продуктивність рендерингу

### Перевірка
Після виправлення:
1. Відкрийте консоль браузера
2. Перейдіть на сторінку редагування гри
3. Помилка про `selected` атрибут більше не з'являється
4. Форма правильно відображає поточні значення
