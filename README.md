# MisterForge FX — versão 0.5 (editor multifaixa)

Editor web de áudio para criação de efeitos sonoros, usando React, TypeScript, Vite e Web Audio API.

## O que mudou

- Interface organizada como um pequeno editor DAW, inspirada na disposição de faixas, régua, transporte e efeitos do Audacity, sem copiar seus elementos gráficos.
- Cada faixa possui controles independentes de volume, silêncio (M) e solo (S).
- Clipes podem ser arrastados para a direita e para a esquerda com o mouse, mantendo a organização vertical por faixa.
- É possível clicar na régua para posicionar o cursor, usar zoom, dividir no cursor, duplicar, excluir e ajustar início/fim de um clipe.
- Piano e flauta tentam carregar gravações reais das notas (C4 a C5) via biblioteca FluidR3_GM. Quando não há internet/amostra, usam síntese de demonstração.
- Bateria com oito sons de percussão sintetizados (versão inicial).
- Ao adicionar notas, o editor reutiliza a faixa do instrumento e insere as notas **em sequência** em vez de colocá-las todas no mesmo instante.
- Mixagem, presets de atmosfera e exportação em WAV.
- Gravação com redução de ruído e cancelamento de eco **do navegador**, quando disponíveis no dispositivo.

## Como usar

1. Abra o [site do MisterForge](https://misterforge-studio.onrender.com/).
2. Clique em **Instrumentos** para tocar piano, flauta ou bateria.
3. Mantenha ativa a opção **Adicionar notas em sequência automaticamente**.
4. Clique em **Editor** e arraste um bloco de áudio na horizontal para mudar sua posição.
5. Clique na régua de tempo e em **Dividir no cursor** para cortar um clipe em duas partes.
6. Use os botões M/S para silenciar ou ouvir isoladamente uma faixa.
7. Exporte seu projeto em WAV.

## Desenvolvimento

Requer Node.js 20 ou posterior.

```sh
npm install
npm run dev
npm run build
```

## Render

O serviço segue como **Static Site** com os seguintes parâmetros:
- Branch: `main`
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`

Um workflow em `.github/workflows/build.yml` executa o build automaticamente em commits na main.

## Limitações atuais

- O **layout de sessão em JSON não inclui áudio**, e não é possível reabrir uma sessão inteira a partir do JSON. Guarde os arquivos originais.
- A qualidade dos samples depende da disponibilidade do serviço externo e do navegador. Caso não carreguem, há fallback sintético.
- A bateria ainda é sintetizada, não um kit acústico gravado.
- A remoção avançada de ruídos (por perfil espectral e/ou IA), o compressor/limitador por faixa e o salvamento completo são melhorias futuras.
- Mover clipes entre faixas arrastando verticalmente ainda não foi implementado; a movimentação atual é horizontal, dentro da mesma faixa.
- A compilação no Render e os testes em navegadores precisam ser validados após o deploy.

## Atribuição dos samples

Os instrumentos de piano e flauta utilizam, quando disponíveis, samples da coleção **FluidR3_GM** hospedada no projeto [midi-js-soundfonts de Benjamin Gleitzman](https://github.com/gleitz/midi-js-soundfonts). Os arquivos FluidR3_GM são disponibilizados sob **Creative Commons Attribution 3.0 (CC BY 3.0)**, conforme a documentação da fonte. Atribuição necessária em qualquer distribuição do produto com uso desses samples.

O código de síntese de demonstração e o motor de edição são componentes independentes.
