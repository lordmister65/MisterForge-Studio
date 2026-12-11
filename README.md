# Estúdio musical open source para criar trilhas e efeitos sonoros com instrumentos reais, edição multifaixa e exportação WAV.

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

## Música medieval de exemplo — O Vale das Lanternas

A aba **🏰 Música medieval de exemplo** traz a composição original instrumental **O Vale das Lanternas**. São 128 compassos em 4/4 a 70 BPM, duração aproximada de **7min19s**, distribuídos em oito capítulos: O amanhecer, Pelas estradas, A aldeia antiga, Brumas da floresta, Luz da lua, O salão dos viajantes, O caminho de volta e As últimas lanternas.

A peça combina harpa, flauta, violino solo, violoncelo, contrabaixo pizzicato, trompa e glockenspiel. Todo o arranjo musical (notas, motivos, progressões e seções) é original; as gravações dos instrumentos são da VSCO 2 Community Edition CC0, com os agradecimentos apresentados no site.

O player próprio da aba permite reproduzir/pausar, ajustar volume, arrastar o cursor e navegar por capítulos. Para evitar baixar a biblioteca completa, a aplicação carrega apenas uma seleção de gravações WAV de cada instrumento quando o usuário inicia a escuta e as transpõe conforme a nota. É necessário conexão com a internet. A função de composição individual permanece separada e não foi substituída pela demonstração.

Limitação: a música de exemplo é um arranjo por eventos musicais reproduzido no navegador, não um arquivo WAV pré-gravado ou masterizado. A experiência sonora final precisa ser conferida em navegador/dispositivos reais após o deploy.

## Sustentação, acordes e BPM — atualização de instrumentos

- Segure uma tecla virtual para manter a nota. Ao soltar, o som tem uma cauda de release suave (ADSR).
- Flauta, cordas e outros instrumentos sustentados usam um trecho repetido da própria gravação VSCO; instrumentos percussivos, harpa e piano preservam o decaimento natural.
- É possível segurar várias notas ao mesmo tempo para criar acordes. O estúdio registra a duração aproximada de cada pressão e insere os sons nas faixas correspondentes.
- Ao clicar no volume de uma faixa, as notas **não são movidas nem reagendadas**; o ganho da reprodução atual é atualizado.
- A linha do tempo possui controle de **50 a 220 BPM**. O BPM ajusta o espaçamento temporal dos eventos e o andamento da reprodução/exportação **sem mudar a afinação** das amostras. A duração natural de cada nota gravada é preservada, por isso é possível ouvir sobreposições ao acelerar muito.
- Correção de áudio: o agendamento das fontes Web Audio agora utiliza `AudioContext.currentTime + delay`, evitando que notas futuras comecem todas juntas depois que o contexto de áudio já está ativo.

**Teste recomendado:** abra Criar minha música, segure Dó por dois segundos, solte, depois segure Mi e Sol juntos. Ouça o resultado; altere o volume da faixa e reproduza novamente. Mude o BPM entre 60, 120 e 180 para conferir o andamento e a afinação.

A sustentação em loop depende das características de cada sample. A primeira carga exige internet; diferenças na continuidade e na naturalidade são possíveis em gravações muito curtas ou com vibrato pronunciado.

## Mover notas entre faixas — organização livre

No editor musical, cada nota agora pode ser arrastada **horizontalmente** para ajustar quando começa e **verticalmente** para transferi-la entre qualquer uma das faixas existentes, mesmo que tenham nomes de instrumentos diferentes. A nota mantém seu som original; a faixa de destino controla volume, silenciar e solo.

- Crie faixas vazias com o botão **＋ Nova faixa**, sem precisar gravar outra nota.
- Segure uma nota e arraste para outra faixa; a faixa de destino fica destacada.
- Coloque duas notas com inícios alinhados para que toquem simultaneamente, ou deixe uma começar depois da outra.
- Clique sem arrastar para excluir uma nota; botão direito na faixa ou × para remover toda a faixa.
- Os controles de BPM e volume continuam disponíveis.

A mudança de faixa **não troca o timbre gravado** da nota: ela reorganiza a composição, não converte piano em violino. A exportação WAV respeita as notas sobrepostas e as posições da linha do tempo.

## Biblioteca de músicas de exemplo

Dentro da aba **🏰 Música medieval de exemplo** agora existe a seção **🎼 Tipos de música**, com seleção entre as trilhas:

- **🏰 Medieval / Fantasia — O Vale das Lanternas:** composição original de cerca de 7min19s em 70 BPM, com harpa, flauta e cordas.
- **🥐 Cozy Game / Padaria — Fornada de Ouro: Manhã no BrasaPão:** eventos musicais enviados pelo usuário, em Dó maior, 4/4, 116 BPM. Os 19 segundos de eventos da partitura enviada foram preservados e estendidos por 16 ciclos com mudanças sutis de intensidade, resultando em **5min04s**. Essa versão estendida é uma demonstração em loop, não uma composição longa totalmente nova com centenas de frases originais. Usa Piano vertical, Glockenspiel, Marimba, Contrabaixo pizzicato, Flauta, Violino pizzicato, Pandeiro, Claves e Triângulo.

Ambas as músicas compartilham o reprodutor com botão de Play/Pausa, navegação por seções e volume, mas a seleção só carrega os sons reais da música escolhida. As gravações continuam sendo obtidas sob demanda da VSCO 2 CE (CC0). Para incluir novas músicas, crie um arquivo de eventos e adicione uma entrada no catálogo no componente `src/MedievalDemo.tsx`.

## Editar as músicas da biblioteca na linha do tempo

A seção **Tipos de música**, dentro da aba **Música medieval de exemplo**, tem agora o botão **✏️ Editar esta música no estúdio** para cada música.

O botão prepara a partitura completa (O Vale das Lanternas ou Fornada de Ouro: Manhã no BrasaPão), baixa uma pequena seleção das gravações VSCO 2 CE necessárias, mantém os buffers compartilhados em memória e abre a aba **Criar minha música** com todas as notas representadas por blocos editáveis.

- Cada instrumento ganha suas próprias faixas; acordes e eventos sobrepostos da mesma família ficam em **vozes separadas** para poder visualizar e arrastar cada nota sem ocultar as outras.
- As posições originais, tonalidade, BPM da partitura e intensidades de cada evento são preservadas.
- A nota individual pode ser movida horizontalmente, transferida entre faixas, excluída com clique; volume, solo e mute de cada faixa continuam operacionais.
- A reprodução longa usa agendamento **progressivo** para não tentar criar milhares de fontes de áudio imediatamente.
- O carregamento das amostras mostra progresso e requer internet. Uma nova abertura substitui a montagem atual após confirmação; exporte seu trabalho em WAV antes de substituir.

**Limitações:** a edição trabalha com uma seleção de amostras originais por instrumento, transpondo-as conforme as notas da partitura. Eventos muito longos de instrumentos sustentados usam repetição de trechos da gravação; piano, harpa e percussões continuam soando com seu decaimento natural. A partitura montada não é salva como arquivo editável entre sessões: a exportação WAV preserva apenas o som final.

### Inspeção detalhada das notas

Após clicar em **Editar esta música no estúdio**, a tela também mostra o nome da composição e uma barra de capítulos clicáveis para localizar as seções de uma música longa. A tabela **Notas da música** exibe o nome da nota, instrumento/faixa, início e duração, com filtro por instrumento e paginação de 20 notas por página. É possível alterar os segundos de início e duração diretamente nos campos numéricos e localizar a nota na linha do tempo. O material de origem continua disponível na biblioteca de músicas; o usuário edita uma cópia na sessão do navegador.

### 🍞 BrasaPão — Menu Inicial: Abertura da Taverna

A biblioteca passa a incluir uma **nova composição de menu**, separada da música de padaria *Fornada de Ouro*. É uma partitura original de **35 segundos**, com **41 eventos**, centrada em **Sol Maior**, com harpa, flautas, violinos, violoncelo, piano, marimba, glockenspiel, contrabaixo e percussão leve.

Os inícios, durações, volumes e notas foram transcritos da nova partitura recebida. A indicação **Violoncelo solo** foi associada ao instrumento **Violoncelo** do catálogo VSCO 2 CE, que é a opção existente para esse timbre. O andamento de **112 BPM** foi escolhido para o projeto porque o usuário não indicou BPM nesta partitura; os eventos são programados usando os tempos absolutos informados.

A composição possui oito partes: Intro – Abertura da Taverna; Tema A – Chegada do Aventureiro; Tema B – O Calor do Forno; Desenvolvimento – A Fornada; Clímax – Cheia a Taverna; Transição – Calmaria; Encerramento do Loop – O Convite; Finalização – Pronto para Jogar.

Na **Biblioteca de músicas**, é possível ouvir ou clicar em **Editar esta música no estúdio** para abrir todas as notas e ajustar o arranjo. Esta versão ainda não realiza repetição automática nem garante emenda contínua; o resultado sonoro depende dos WAVs da VSCO e precisa ser testado no navegador.



## Licenciamento

O **MisterForge Studio** é um projeto de código aberto (*open source*).

### Código-fonte — GNU AGPL v3.0

O código-fonte original do MisterForge Studio é disponibilizado sob a licença **GNU Affero General Public License v3.0 (AGPL-3.0)**.

É permitido usar, estudar, modificar e redistribuir o código, respeitando os termos dessa licença, incluindo as obrigações de disponibilização do código-fonte correspondente quando aplicáveis.

Consulte o arquivo [LICENSE](LICENSE) para conhecer os termos completos.

### Instrumentos musicais — CC0 1.0

As gravações dos instrumentos utilizadas pelo aplicativo são provenientes da **VSCO 2 Community Edition**, disponibilizada sob a licença **Creative Commons CC0 1.0 Universal**.

Essas gravações podem ser utilizadas, modificadas e distribuídas, inclusive para fins comerciais, conforme a licença CC0.

A licença AGPL v3.0 do código-fonte do MisterForge Studio não altera a licença original dessas gravações.

**Créditos:** Versilian Studios e colaboradores da VSCO 2 Community Edition.

- [Biblioteca original VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE)
- [Licença CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)

### Músicas criadas pelos usuários

As músicas criadas ou exportadas no MisterForge Studio não ficam automaticamente sujeitas à AGPL v3.0 apenas por utilizarem o aplicativo. Os direitos sobre cada composição dependem de sua autoria e de eventuais materiais de terceiros utilizados.
