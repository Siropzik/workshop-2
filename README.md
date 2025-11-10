# workshop-2 — Simple TypeScript Utility Library

Лабораторна робота №2.  
Мета — ознайомлення з npm, package.json, TypeScript, SemVer, .env, ESLint, Prettier, Husky, Commitlint.

## Встановлення та запуск

```bash
npm install
npm run demo
npm run typecheck
npm run lint
npm run format:check
npm run build
```

## Змінні оточення (.env)

```
APP_PRECISION=3
LOG_LEVEL=debug
```

## Публічний API

| Функція / Клас                  | Опис                                  |
| ------------------------------- | ------------------------------------- |
| `add(values: number[])`         | Повертає суму чисел (змінено у 2.0.0) |
| `capitalize(s: string)`         | Робить першу літеру великою           |
| `formatNumber(value, options?)` | Форматує число з точністю з `.env`    |
| `groupBy<T>(arr, key)`          | Групує масив об'єктів за ключем       |
| `Logger(level)`                 | Логер з рівнями silent / info / debug |
| `config`                        | Валідовані змінні оточення через zod  |

## Еволюція версій (SemVer)

| Версія  | Зміни                                        |
| ------- | -------------------------------------------- |
| `0.1.0` | Функції `add`, `capitalize` з `any`          |
| `0.2.0` | Типізація number/string                      |
| `0.3.0` | `formatNumber` + `NumberFormatOptions`       |
| `0.4.0` | `interface User`, `groupBy<T>`               |
| `0.5.0` | `Logger`, `.env`, `zod`                      |
| `1.0.0` | Стабільний API + заборона `any`              |
| `2.0.0` | **Breaking change:** `add(values: number[])` |

## Теги версій

https://github.com/Siropzik/workshop-2/tags
