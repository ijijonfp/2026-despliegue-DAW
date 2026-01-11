# VinylVault (demo full‑stack para clase)

Stack:
- Frontend: HTML/CSS/JS (vanilla)
- Backend: PHP (endpoints JSON en `/api`)
- BBDD: MySQL (SQL en `/sql/seed.sql`)

## 1) Preparar MySQL en local
Importa `sql/seed.sql` en tu servidor MySQL (XAMPP/MAMP/Docker/etc.).

Ejemplo con consola (ajusta usuario/contraseña):
```bash
mysql -u root -p < sql/seed.sql
```

## 2) Ejecutar en local (recomendado)
Sirve todo con el servidor integrado de PHP (así frontend y backend comparten dominio):
```bash
php -S localhost:8000
```
Abre:
- http://localhost:8000/
- http://localhost:8000/api/products.php

## 3) Configurar conexión a DB (si hace falta)
En `api/db.php` hay valores por defecto. También puedes usar variables de entorno:
- DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASS
