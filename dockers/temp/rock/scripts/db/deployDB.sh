export PGPASSWORD="123456"
psql -h rock-postgres -p 5432 -d postgres -U postgres -af ${PATH_SCRIPTS_ROCK}/db/sqls/create_rock_databases.sql --set ON_ERROR_STOP=on