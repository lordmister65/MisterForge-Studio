# MisterForge FX — versão 0.3

Editor web de efeitos sonoros com **React, TypeScript, Vite e Web Audio API**.

## O que esta versão já faz

- Importação de vários arquivos WAV, MP3 ou formatos aceitos pelo navegador
- Gravação de áudio pelo microfone em HTTPS
- Linha do tempo com faixas independentes e forma de onda
- Ajustes de nome, posição inicial, volume, silenciar e excluir faixa
- Recorte não destrutivo de início/fim de cada clipe
- Duplicação de clipes na linha do tempo
- Reprodução multifaixa sincronizada
- Quatro atmosferas: tensão, terror, magia e ficção científica
- Efeitos de filtro, distorção, eco e reverberação por atmosfera
- Renderização da mixagem e exportação WAV estéreo 16 bits
- Exportação do layout em JSON (sem embutir os arquivos de áudio)
- Processamento local no navegador, sem enviar gravações ao servidor

## Desenvolvimento

Requisitos: Node.js 20 ou mais recente.

```sh
npm install
npm run dev
```

Acesse o endereço exibido pelo Vite no terminal.

Para conferir o build:

```sh
npm run build
npm run preview
```

## Render

O arquivo `render.yaml` está configurado para um Static Site:

- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Branch:** `main`

Se você criou o serviço **manualmente** no Render como Static Site, atualize esses dois campos no painel para que ele não tente publicar o antigo arquivo `index.html` sem compilar TypeScript.

Se o serviço foi criado via **Blueprint**, sincronize a configuração do Blueprint com o repositório.

## Limitações da versão 0.2

- Já há recorte não destrutivo das extremidades; ainda faltam divisão de clipes em pontos arbitrários, arrastar com o mouse e automação por faixa.
- O efeito de atmosfera é compartilhado pela mixagem, e é aplicado na reprodução e na exportação.
- O JSON exporta **apenas a organização**; mantenha seus arquivos de áudio originais.
- Não há persistência do áudio entre recarregamentos.
- Arquivos longos podem consumir bastante memória no navegador.
- Ainda faltam testes automatizados e validação do build em ambiente CI.

## Próxima etapa

Recorte de clipes, drag-and-drop, edição de efeitos por faixa, salvamento completo da sessão e ajustes refinados em tempo real.
