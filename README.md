# CodeCase Technology

Site institucional desenvolvido com React, TypeScript, Vite e Tailwind CSS.

## Desenvolvimento local

```bash
npm install
npm run dev
```

O servidor de desenvolvimento escuta apenas em `127.0.0.1` por segurança.
O projeto não precisa de chaves de API ou outros segredos no navegador.

## Verificações

```bash
npm run lint
npm run build
npm run security:audit
```

O arquivo `public/_headers` configura cabeçalhos de segurança em provedores que
adotam esse formato. Em outros provedores, replique esses cabeçalhos na
configuração da hospedagem.
