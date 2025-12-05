# 🚀 INSTRUÇÕES RÁPIDAS

## 📋 Passo a Passo para Publicar na Vercel

### 1️⃣ Configurar o Número do WhatsApp

Abra o arquivo `src/App.jsx` e encontre a linha 124:

```javascript
const phoneNumber = '5511999999999'; // COLOQUE SEU NÚMERO AQUI
```

**Substitua** pelo seu número no formato: `55 + DDD + NÚMERO`

Exemplos:
- São Paulo: `5511987654321`
- Rio de Janeiro: `5521987654321`
- Brasília: `5561987654321`

### 2️⃣ Testar Localmente

```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento
npm run dev
```

Abra no navegador: `http://localhost:5173`

Teste no seu celular:
1. Veja o IP local no terminal (ex: 192.168.1.100:5173)
2. Acesse pelo celular na mesma rede WiFi

### 3️⃣ Publicar na Vercel (MAIS FÁCIL)

#### Opção A - Via Site (Recomendado)

1. Crie uma conta grátis em: https://vercel.com
2. Conecte com seu GitHub
3. Faça upload do projeto para o GitHub:
   ```bash
   git init
   git add .
   git commit -m "Landing page repetidor WiFi"
   git branch -M main
   # Crie um repositório no GitHub e cole o comando que aparece lá
   ```
4. Na Vercel, clique em "New Project"
5. Selecione seu repositório
6. Clique em "Deploy" (a Vercel detecta tudo automaticamente!)
7. Aguarde 2 minutos ✨
8. Sua página está no ar!

#### Opção B - Via Terminal

```bash
npm install -g vercel
vercel login
vercel
```

Siga as instruções e pronto!

### 4️⃣ Criar Anúncio no Facebook

#### Texto Sugerido:

```
🚨 Seu WiFi está lento demais?

Faça um TESTE GRÁTIS agora e descubra o que está
errado com sua internet!

✅ Teste em 1 minuto
✅ Sem cadastro
✅ Solução garantida

👉 Clique aqui e teste AGORA!
```

#### Configurações:

**Objetivo:** Tráfego ou Conversões

**Público:**
- Idade: 25-55 anos
- Localização: Sua cidade/região
- Interesses: 
  - Tecnologia
  - Netflix
  - YouTube
  - Trabalho remoto
  - Jogos online

**Posicionamentos:**
- ✅ Stories Instagram
- ✅ Stories Facebook
- ✅ Feed Facebook
- ✅ Reels Instagram

**Link:** Seu link da Vercel (ex: seu-projeto.vercel.app)

**Orçamento Sugerido:** R$ 20-50/dia para começar

### 5️⃣ Personalizar o Quiz

Edite o arquivo `src/App.jsx` e modifique o array `QUESTIONS` (linha 3):

```javascript
const QUESTIONS = [
  {
    id: 1,
    title: "Sua pergunta aqui?",
    options: [
      { id: 'A', icon: '😊', text: 'Opção A' },
      { id: 'B', icon: '🎯', text: 'Opção B' },
      // ... mais opções
    ]
  },
  // ... mais perguntas
];
```

### 6️⃣ Mudar Cores

Edite `src/index.css` nas linhas 13-21:

```css
:root {
  --primary: #6366f1;      /* Cor principal */
  --secondary: #8b5cf6;    /* Cor secundária */
  --success: #10b981;      /* Verde (sucesso) */
  --danger: #ef4444;       /* Vermelho (alerta) */
  /* ... */
}
```

### 7️⃣ Acompanhar Resultados

Na Vercel você pode ver:
- 📊 Número de acessos
- 🌍 De onde vêm os visitantes
- 📱 Dispositivos usados

Para rastrear conversões (cliques no WhatsApp), considere adicionar:
- Google Analytics
- Facebook Pixel
- Meta Pixel

## ❓ Problemas Comuns

### "npm não é reconhecido"
Instale o Node.js: https://nodejs.org

### "Erro ao fazer deploy"
Certifique-se que tem um arquivo `package.json` na raiz do projeto

### "WhatsApp não abre"
Verifique se o número está no formato correto: `5511999999999`

### "Página não carrega no celular"
Verifique se está usando HTTPS (a Vercel faz isso automaticamente)

## 💰 Investimento

- ✅ Vercel: **GRÁTIS**
- ✅ Domínio personalizado: R$ 40/ano (opcional)
- 💰 Anúncios Facebook: A partir de R$ 20/dia

## 📞 Próximos Passos

1. Configure o número do WhatsApp ✅
2. Teste localmente ✅
3. Publique na Vercel ✅
4. Crie o anúncio no Facebook ✅
5. Acompanhe os resultados 📊
6. Otimize conforme necessário 🚀

---

**Boa sorte com suas vendas! 🎉**

