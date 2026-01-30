# Realtime delivery

## Development

- Copy env

```
cp .env.example .env

```

- Start dev server

```
npm run start:dev
```

Access webiste: http://localhost:8888/api/admin

## Database

### Create local databae

Create local database via docker:

```
docker-compose up -d --build
```

### Migration

- Create migration

```
npm run migration:create --name=[create-...-table]
```

- Run migration

```
npm run migration:run
```

- Revert a migration

```
npm run migration:revert
```

- Default:
  Add MIGRATION_DEFAULT_COLUMNS and MIGRATION_DEFAULT_FOREIGN_KEYS into every create table files.

- Foregin key:
  Set name of foregin key with rule: `FK_[Column]_[Parent_table]_[Parent_column_id]`

Read more: https://orkhan.gitbook.io/typeorm/docs/migrations#using-migration-api-to-write-migrations

### Seeder

Create a new migration file for seeder.

```
npm run migration:create --name=[insert-...]
```
