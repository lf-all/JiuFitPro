# 🥋 JiuFit PRO

> Gestão de atletas para academias de Jiu-Jitsu — controle de presença, progressão de faixas e agenda de promoções.

---

## ✨ Funcionalidades

- 📊 **Dashboard** com total de atletas, prontos para graduação e gráficos de frequência
- 👥 **Gestão de atletas** com controle de faixa, graus e aulas
- ✅ **Chamada em massa** — marque a presença de vários atletas de uma vez
- 🏅 **Agenda de promoções** — agende exames de faixa com data e objetivo
- 👻 **Inativos** — veja atletas ausentes há mais de 30 dias
- 📤 **Exportar / Importar** backup em JSON
- 🌙 **Modo escuro**
- 📱 **Funciona offline** (PWA)

---

## 🖥️ Download para Windows (Desktop)

### 1. Acesse a página de releases

Vá em **[Releases](../../releases)** no menu lateral direito do repositório, ou clique diretamente na tag da versão mais recente.

### 2. Baixe o instalador

Na seção **Assets** do release, baixe o arquivo:

```
JiuFit PRO Setup 1.0.0.exe
```

### 3. Instale

1. Dê duplo clique no `.exe` baixado
2. Se o Windows exibir um aviso de segurança (*"Windows protegeu seu computador"*), clique em **"Mais informações"** → **"Executar assim mesmo"**
3. Siga o assistente de instalação
4. O JiuFit PRO aparecerá no menu Iniciar e na área de trabalho

> Os dados ficam salvos localmente no seu computador via IndexedDB. Use **Exportar** regularmente para fazer backup.

---

## 📱 Instalar no Celular (PWA)

A versão web funciona como um app instalável direto pelo navegador, sem precisar de loja.

### Android — Google Chrome

1. Acesse **https://SEU_USUARIO.github.io/jiufit/** no Chrome
2. Aguarde carregar completamente
3. Um banner aparecerá na parte inferior: **"Adicionar à tela inicial"** — toque nele
4. Se o banner não aparecer: toque no menu **⋮** (três pontos) → **"Adicionar à tela inicial"**
5. Confirme tocando em **"Adicionar"**

O ícone do JiuFit PRO aparecerá na sua tela inicial como um app normal. ✅

### iPhone / iPad — Safari

> ⚠️ No iOS o Safari é obrigatório — o Chrome não suporta instalação de PWA no iPhone.

1. Abra **https://SEU_USUARIO.github.io/jiufit/** no **Safari**
2. Toque no botão de compartilhar **⬆** (barra inferior do Safari)
3. Role a lista para baixo e toque em **"Adicionar à Tela de Início"**
4. Edite o nome se quiser e toque em **"Adicionar"**

O app abrirá em tela cheia, sem barra do navegador. ✅

### Funciona offline?

Sim. Após a primeira visita com internet, o app funciona completamente offline. Os dados são salvos no próprio dispositivo.

---

## 🔄 Como atualizar

**Desktop:** Baixe e instale o novo `.exe` da página de releases — ele substitui a versão anterior automaticamente.

**Celular:** Abra o app com internet. A atualização é aplicada automaticamente em segundo plano. Na próxima abertura, a nova versão já estará ativa.

---

## 💾 Backup dos dados

Os dados ficam salvos **localmente** no dispositivo (não vão para nenhum servidor). Para não perder nada:

1. Abra o app → tela inicial → clique em **Exportar**
2. Salve o arquivo `.json` gerado em um lugar seguro (Google Drive, etc.)
3. Para restaurar: clique em **Importar** e selecione o arquivo

---

## 🛠️ Tecnologias

- [Dexie.js](https://dexie.org/) — banco de dados local (IndexedDB)
- [Chart.js](https://www.chartjs.org/) — gráficos
- [Tailwind CSS](https://tailwindcss.com/) — estilização
- [Font Awesome](https://fontawesome.com/) — ícones
- [Electron](https://www.electronjs.org/) — versão desktop
- Service Worker — cache e suporte offline (PWA)

---

## 📄 Licença

MIT — feito por **lf-all**
