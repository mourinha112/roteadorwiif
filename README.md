# 📶 Quiz Repetidor WiFi - Landing Page

Landing page com quiz interativo para venda de repetidor WiFi. Desenvolvido em React com foco em dispositivos móveis e otimizado para conversão.

## ✨ Funcionalidades

- 🎯 Quiz interativo com 5 perguntas personalizadas
- 📊 Simulação de teste de conexão WiFi
- 🎨 Design moderno e responsivo (mobile-first)
- 💬 Integração direta com WhatsApp
- ⚡ Animações suaves e interface atraente
- 🚀 Otimizado para conversão

## 🚀 Como Usar

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

Acesse: `http://localhost:5173`

### Build para Produção

```bash
npm run build
```

## 📱 Deploy na Vercel

### Opção 1: Via Dashboard da Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Faça login ou crie uma conta
3. Clique em "Add New Project"
4. Importe seu repositório do GitHub
5. A Vercel detectará automaticamente o Vite
6. Clique em "Deploy"

### Opção 2: Via CLI

```bash
npm install -g vercel
vercel login
vercel
```

## ⚙️ Configuração

### WhatsApp

Edite o arquivo `src/App.jsx` na linha 124 e adicione seu número com código do país:

```javascript
const phoneNumber = '5511999999999'; // Formato: código país + DDD + número
```

Exemplo:
- Brasil: `5511999999999` (55 = Brasil, 11 = São Paulo)
- Portugal: `351912345678` (351 = Portugal)

### Personalização

Você pode personalizar:

1. **Perguntas do Quiz**: Edite o array `QUESTIONS` no `src/App.jsx`
2. **Cores**: Modifique as variáveis CSS em `src/index.css` na seção `:root`
3. **Textos**: Altere os textos diretamente nos componentes
4. **Estatísticas do Teste**: Modifique os valores na tela de resultado

## 🎨 Tecnologias

- ⚛️ React 18
- ⚡ Vite
- 🎨 CSS3 (Animações e Gradientes)
- 📱 Mobile-First Design

## 📊 Estrutura do Funil

1. **Welcome** - Tela de boas-vindas com CTA
2. **Quiz** - 5 perguntas sobre problemas de WiFi
3. **Analyzing** - Simulação de teste de conexão
4. **Result** - Resultado com problema detectado + Solução + CTA WhatsApp

## 💡 Dicas de Marketing

### Para Anúncios no Facebook

**Sugestão de Texto:**
```
🔴 Seu WiFi está lento? Faça um teste GRÁTIS!

✅ Descubra em 1 minuto se você está perdendo velocidade
✅ Solução profissional garantida
✅ Sem cadastro, 100% grátis

👉 Clique e teste agora!
```

**Público Sugerido:**
- Idade: 25-55 anos
- Interesses: tecnologia, streaming, jogos, trabalho remoto
- Comportamento: usuários de internet móvel

**Tipos de Anúncio:**
- Stories do Instagram/Facebook
- Feed do Facebook
- Reels do Instagram

## 📝 Licença

Este projeto é de uso livre para fins comerciais.

## 🆘 Suporte

Se tiver dúvidas ou precisar de ajuda:
- Consulte a documentação do React: [reactjs.org](https://reactjs.org)
- Documentação do Vite: [vitejs.dev](https://vitejs.dev)
- Documentação da Vercel: [vercel.com/docs](https://vercel.com/docs)

---

Feito com ❤️ para aumentar suas vendas!

