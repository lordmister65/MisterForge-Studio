# MisterForge FX — biblioteca de instrumentos reais VSCO 2

Editor de áudio gratuito desenvolvido com React, TypeScript, Vite e Web Audio API.

## Instrumentos reais da VSCO 2 Community Edition

A antiga seleção de piano, flauta e bateria sintetizada foi substituída por um catálogo de **50 instrumentos, articulações e peças de percussão** a partir de gravações acústicas reais da **VSCO 2 Community Edition** (CC0 1.0).

Inclui famílias de pianos, harpa, violinos, violas, violoncelos, contrabaixos, flauta, clarinete, oboé, fagote, flautim, trompete, trombone, trompa, tuba, glockenspiel, xilofone, marimba e diversas percussões acústicas.

- Catálogo com busca e filtros.
- Teclado cromático, com sustenidos e várias oitavas, e botões de percussão.
- Carregamento **sob demanda** de amostras WAV do repositório CC0.
- Afinar notas intermediárias a partir da gravação real mais próxima (mudança de pitch); não equivale a ter uma gravação própria para cada nota.
- Clipes inseridos na linha do tempo, mantidos em uma faixa por instrumento, com exportação WAV.
- Em caso de indisponibilidade de download, informa erro ao usuário: **não substitui automaticamente por som sintetizado**.

As gravações não estão armazenadas inteiramente no repositório/site, porque têm vários gigabytes. Portanto, a reprodução dos instrumentos requer internet e disponibilidade do host externo. As 50 entradas são seleções musicais da coleção; **não são todos os 3.168 arquivos WAV do pacote integral**, e a edição Community não contém necessariamente todos os instrumentos da edição comercial.

### Créditos e agradecimentos

Nosso agradecimento à **Versilian Studios**, às pessoas que gravaram os instrumentos, aos colaboradores e à comunidade que disponibilizou a biblioteca **VSCO 2 Community Edition**.

- [VSCO 2 Community Edition — site oficial](https://versilian-studios.com/vsco-community/)
- [Coleção aberta de WAVs VSCO 2 CE](https://github.com/sgossner/VSCO-2-CE)
- [Licença CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/)

A biblioteca indicada é publicada sob CC0: distribuição, modificações e uso comercial são permitidos sem pagamento e sem obrigação de atribuição. Agradecimentos foram incluídos voluntariamente na interface. Respeite quaisquer licenças de outros áudios que você importar manualmente.

O editor é gratuito. As versões anteriores usavam amostras FluidR3_GM com atribuição CC BY 3.0, que **não fazem parte da nova biblioteca de instrumentos**.

## Uso

Abra [MisterForge FX](https://misterforge-studio.onrender.com/), vá em **Instrumentos**, procure um instrumento, toque uma nota e escolha se deseja adicioná-la à linha do tempo. Em **Editor**, você pode importar áudios, reorganizar clipes, ajustar volume, dividir faixas, aplicar atmosfera e exportar WAV.

## Desenvolvimento e deploy

```bash
npm install
npm run dev
npm run build
```

Site estático no Render com publicação de `dist`; workflow `.github/workflows/build.yml` compila a branch `main`.

**Limitações:** layout JSON ainda não incorpora os áudios importados; sem salvamento completo, time stretching de alta qualidade ou efeitos de ruído por IA; gravações da VSCO são descarregadas via internet (WAV), e a qualidade do pitch varia conforme a distância da nota gravada. Teste o site no navegador após publicar.
