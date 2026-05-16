# Random Color Server

Servidor Express que gera cores hex aleatórias para uso no projeto `Player-M-sica`.

Funcionalidades principais:

- Endpoint `/random-color` que retorna `{ color, textColor, ts }`.
- Segurança básica com `helmet` e `cors`.
- Rate limiting em `/random-color`.
- Logging com `morgan`.
- Health check em `/health`.
- Serve arquivos estáticos (para hospedar `index.html`, `style.css`, `app.js`).

Como usar localmente

```powershell
# instalar dependências
npm install

# iniciar em desenvolvimento (recarregamento automático)
npm run dev

# iniciar em produção
npm start
```

Rodando em Docker

```powershell
docker build -t random-color-server .
docker run -p 3000:3000 random-color-server
```

Observações

- O endpoint expõe CORS para permitir chamadas diretas do navegador. Proteja em produção se necessário.
- Ajuste limites de rate-limit no `server.js` conforme tráfego esperado.
# Player-M-sica