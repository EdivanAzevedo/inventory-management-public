# Inventory Management

![PHP](https://img.shields.io/badge/PHP-8.3-777BB4?logo=php)
![Laravel](https://img.shields.io/badge/Laravel-13-FF2D20?logo=laravel)
![Vue](https://img.shields.io/badge/Vue-3-42b883?logo=vue.js)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?logo=mysql)
![License](https://img.shields.io/badge/License-MIT-green)

Sistema de gerenciamento de estoque com controle de produtos, variações (SKUs) e movimentações com rastreabilidade completa.

## Stack

| | Tecnologia |
|---|---|
| **API** | PHP 8.3, Laravel 13, Sanctum, MySQL 8.0 |
| **SPA** | Vue 3 (Composition API), Pinia, Vue Router 4, Tailwind CSS 3 |
| **Arquitetura** | Clean Architecture — Domain · Application · Infrastructure |
| **Dev** | Vite, Concurrently, PHPUnit |

## Quick Start

**Pré-requisitos:** PHP 8.3, Composer, Node 18+, MySQL 8.0

```bash
git clone https://github.com/EdivanAzevedo/inventory-management.git
cd inventory-management
cp src/.env.example src/.env   # configure DB_DATABASE, DB_USERNAME, DB_PASSWORD
make setup                     # instala deps e roda migrations
make dev                       # sobe API :8000 + Vue SPA :5173
```

Credenciais de exemplo em [docs/installation.md](docs/installation.md).

## Documentação

- [Arquitetura](docs/architecture.md)
- [API Reference](docs/api.md)
- [Instalação detalhada](docs/installation.md)
- [Módulos](docs/modules.md)
- [Banco de dados](docs/database.md)
- [Changelog](docs/changelog.md)

## Licença

MIT
