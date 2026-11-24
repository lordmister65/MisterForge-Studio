# MisterForge FX — Criador de músicas com instrumentos reais

O **MisterForge FX** é um criador de músicas gratuito no navegador. Agora o foco é tocar notas de instrumentos reais e organizar uma composição na linha do tempo, sem gravação pelo microfone nem importação de áudios.

## Como criar sua música

1. Escolha um dos instrumentos ou articulações no catálogo de 50 opções.
2. Clique nas teclas ou no botão de percussão. Cada nota entra automaticamente em uma faixa do respectivo instrumento.
3. **Clique em uma nota para excluí-la.**
4. **Arraste uma nota horizontalmente para alterar seu momento de entrada.**
5. Para excluir uma faixa e todas as notas dela, **clique com o botão direito na faixa → Excluir faixa e notas** ou pressione o botão **×** ao lado do instrumento.
6. Use **M** (silenciar), **S** (solo) e o controle de volume de cada faixa, escute a composição e exporte o resultado em **WAV**.

A interface foi simplificada com quatro etapas e controles essenciais. O botão **Nova música** limpa a composição após confirmação. Não há mais microfone, importador de áudio, editor de waveform, efeitos de áudio externos nem ferramentas de corte de gravações.

## Instrumentos e licença

O catálogo inclui **50 opções** entre instrumentos, articulações e peças de percussão, com gravações reais da [VSCO 2 Community Edition](https://versilian-studios.com/vsco-community/), publicada sob [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Inclui pianos, harpa, cordas, madeiras, metais e percussões acústicas.

**Créditos e agradecimentos:** agradecemos à **Versilian Studios**, aos músicos e às pessoas envolvidas na gravação e disponibilização gratuita da biblioteca, preservando links e os créditos no próprio site. [Repositório aberto das gravações](https://github.com/sgossner/VSCO-2-CE).

As gravações WAV são carregadas **sob demanda** do repositório externo, em vez de armazenar todos os vários gigabytes no site. Portanto, é necessária conexão com a internet; notas intermediárias usam transposição da gravação acústica mais próxima. A biblioteca é composta por gravações reais, não por um sintetizador de fallback.

## Execução

```sh
npm install
npm run dev
npm run build
```

Publicado como site estático no [Render](https://misterforge-studio.onrender.com/); a ação GitHub em `.github/workflows/build.yml` verifica a compilação.

## Limitações

- O projeto exporta a **música final em WAV**. Salvar e reabrir um projeto totalmente editável ainda não foi implementado.
- A qualidade de cada nota depende da distância da gravação de referência, e os samples dependem do host externo.
- As 50 opções são uma seleção de instrumentos e articulações da VSCO CE, não todos os WAVs do acervo integral.
