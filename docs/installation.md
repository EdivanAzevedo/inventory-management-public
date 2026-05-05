# Instalação

## Pré-requisitos

- PHP 8.3+
- Composer 2.x
- Node.js 18+ e npm
- MySQL 8.0+
- Make (pré-instalado em Linux/macOS; Windows: [Git Bash](https://gitforwindows.org/) ou [WSL](https://learn.microsoft.com/pt-br/windows/wsl/))

## Passos

```bash
git clone https://github.com/EdivanAzevedo/inventory-management.git
cd inventory-management
cp src/.env.example src/.env
```

Configure as variáveis no `src/.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=inventory_management
DB_USERNAME=seu_usuario
DB_PASSWORD=sua_senha
```

```bash
make setup
```

O `make setup` executa em sequência: `composer install`, copia `.env` se ausente, gera `APP_KEY`, roda as migrations e instala as dependências do frontend Vue.

## Ambiente de desenvolvimento

```bash
make dev
```

Inicia em paralelo via `concurrently`:

| Processo | URL | Descrição |
|---|---|---|
| `server` | `http://localhost:8000` | API Laravel (JSON puro) |
| `vue` | `http://localhost:5173` | Vue SPA (frontend) |
| `queue` | — | Worker da fila de jobs |
| `logs` | — | Log tail colorido (`pail`) |

Acesse `http://localhost:5173` para usar o sistema.

## Comandos disponíveis

```bash
make setup   # instala deps e roda migrations
make dev     # sobe toda a stack
make test    # executa a suíte de testes PHPUnit
```

## Usuários de exemplo

Criados pelo `UserSeeder` com senha padrão `password`:

| Nome | E-mail | Role | Permissões |
|---|---|---|---|
| Administrador | `admin@example.com` | `admin` | Acesso total |
| Operador | `operator@example.com` | `operator` | Entradas, saídas, consultas |
| Visualizador | `viewer@example.com` | `viewer` | Somente leitura |

> O seeder é idempotente: executar novamente não duplica os usuários. Altere as senhas antes de qualquer deploy em produção.

## Rodar apenas o seeder de usuários

```bash
cd src && php artisan db:seed --class=UserSeeder
```
