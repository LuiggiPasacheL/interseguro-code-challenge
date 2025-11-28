# Desafío tecnico - Interseguro 

Este repositorio reúne tres componentes para el desafío:

- `go-refactorizacion-qr/` — Servicio en Go (API). Ver más en: [go-refactorizacion-qr](./go-refactorizacion-qr/README.md)
- `node-procesamiento-matrices/` — Servicio en Node.js para procesamiento de matrices. Ver más en: [node-procesamiento-matrices](./node-procesamiento-matrices/README.md)
- `frontend/` — Frontend estático (nginx + HTML). Consulte `frontend/index.html` para la entrada.

Este proyecto contiene una API en Go y un servicio en Node.js que procesan matrices, junto a un frontend estático y orquestación por Docker Compose. Los READMEs de cada subproyecto contienen instrucciones detalladas de instalación, ejecución y pruebas.

Cómo profundizar:

- Para la API en Go: `go-refactorizacion-qr/README.md`
- Para el servicio Node.js: `node-procesamiento-matrices/README.md`
- Para el frontend: vea `frontend/index.html` o abra la carpeta `frontend/`

Requisitos rápidos:

- Docker y Docker Compose (recomendado para levantar todo rápido).
- Go (para trabajar con `go-refactorizacion-qr` localmente).
- Node.js / npm (para `node-procesamiento-matrices`).

Uso rápido (desde la raíz):

1. Levantar con Docker Compose (usa las imágenes/servicios definidos):

	docker-compose up --build

2. Ingresar al puerto [8080](http://localhost:8080)
