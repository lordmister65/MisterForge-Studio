# MisterForge FX

**A forja onde sons comuns se transformam em efeitos extraordinários.**

Primeiro protótipo do MisterForge FX, um laboratório de transformação sonora e editor de efeitos para jogos.

## Como experimentar

1. Baixe o repositório (Code > Download ZIP) e extraia.
2. Abra `index.html` em um navegador atualizado (Chrome ou Edge).
3. Clique em **Testar demonstração** ou **Importar áudio**.
4. Experimente os estilos **Tensão crescente**, **Terror**, **Magia** e **Ficção científica**.
5. Ajuste os efeitos na aba **Editor profissional**.
6. Clique em **Processar efeito**, **Ouvir transformação** e **Exportar WAV**.

**Para gravar com microfone**, o navegador exige uma origem segura. Rode em `http://localhost` ou em uma página HTTPS (por exemplo, com um servidor local simples: `python -m http.server 8000`). Depois acesse `http://localhost:8000` e permita o microfone.

## Recursos v0.1

- Importar arquivos de áudio decodificáveis pelo navegador
- Gravar do microfone (em HTTPS/localhost)
- Som de demonstração gerado localmente
- Visualização de forma de onda
- Dois modos: laboratório com estilos e editor manual
- Filtros, distorção, eco, reverberação, pulsação e inversão
- Processamento local sem enviar áudio para servidores
- Exportação de arquivo WAV PCM de 16 bits

## Limitações conhecidas

- É um **protótipo web**, ainda não um aplicativo Windows instalável.
- Não há seleção e corte de trechos nem edição multifaixa nesta versão.
- O resultado precisa ser processado novamente ao alterar controles.
- A duração máxima e o uso de memória dependem do navegador e do tamanho do áudio.
- O microfone não funciona em qualquer contexto `file://` e depende de permissões.
- Formato .nds e áudio para Nintendo DS exigem um processo de conversão separado.

## Próximos passos

- Editor de recorte e seleção
- Camadas de áudio e histórico desfazer/refazer
- Biblioteca de presets personalizados
- Empacotamento para Windows
- Testes automatizados e otimização de performance

Código inicial criado para o projeto privado MisterForge Studio.


## Publicar no Render

O repositório contém um `render.yaml` para implantação como **Static Site** (sem backend nem banco de dados).

1. No [Render Dashboard](https://dashboard.render.com/), escolha **New > Blueprint**.
2. Conecte o GitHub, autorizando o Render a acessar o repositório privado `lordmister65/MisterForge-Studio`.
3. Selecione a branch `main`; o Render identificará o `render.yaml`.
4. Revise o serviço `misterforge-fx` e confirme a criação no painel do Render.
5. Após o deploy, abra a URL `onrender.com` exibida pelo Render (ela só existe depois da criação).

O Blueprint copia o `index.html` para a pasta `public` na etapa de build. O site recebe HTTPS do Render, necessário para uso do microfone. Cada commit na branch conectada dispara nova publicação.

**Atenção:** embora o repositório seja privado, a aplicação publicada como Static Site será acessível publicamente por sua URL. Os áudios continuam sendo processados localmente no navegador e não são enviados a um servidor pelo código atual.
