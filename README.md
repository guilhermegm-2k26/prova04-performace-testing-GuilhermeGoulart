# Prova 04 — Testes de performance com k6

Autor da entrega — Guilherme Goulart.

Repositório — [guilhermegm-2k26/prova04-performace-testing-GuilhermeGoulart](https://github.com/guilhermegm-2k26/prova04-performace-testing-GuilhermeGoulart).

Automação de três consultas GET com k6, validações de conteúdo, métricas por endpoint e relatórios JSON e HTML. A API de referência é a [Dragon Ball API](https://dragonball-api.com/api-docs).

## Critérios da prova

A foto dos critérios enviada em 30/11/2026 define os itens abaixo. Os valores entre parênteses na folha foram interpretados como os pesos de avaliação, que somam dez pontos.

| Critério | Implementação | Peso |
| --- | --- | --- |
| Rampa usando `stages`, início com 7 VUs, máximo de 92 VUs e duração de 3,5 minutos | Executor `ramping-vus`, `startVUs: 7` e etapas somando 210 segundos | 3 |
| 90% das respostas abaixo de 6.800 ms e menos de 25% das requisições com erro | `http_req_duration: ['p(90)<6800']` e `http_req_failed: ['rate<0.25']` | 3 |
| Pipeline executando no GitHub Actions | Workflow executa formatação, smoke e carga completa a cada push e pull request | 4 |

O trecho da folha exige a pipeline em execução para validar os demais itens. A validação remota desta versão depende do commit e do push feitos pelo autor. A folha fotografada não informa site obrigatório nem proibição de repetir APIs.

## Alvo e ambiente da carga

Os três caminhos da Dragon Ball API foram conferidos com consultas individuais ao serviço público. A documentação consultada descreve os endpoints, mas a autorização para executar uma carga de 92 usuários no serviço público não foi confirmada.

A carga completa roda em uma API local controlada, criada automaticamente pelo comando de execução. Ela serve amostras JSON capturadas das três rotas públicas, preservadas em `src/fixtures/dragonball-api.json` com origem e data de captura. O servidor usa uma porta livre em `127.0.0.1` e é encerrado ao fim da execução.

As métricas da carga descrevem o servidor Node.js local com dados fixos. Tempo de rede externa, banco de dados, cache e infraestrutura do provedor ficam fora dessa medição. Conforme confirmação do autor durante a prova, o professor permite a execução contra uma API local controlada.

## Cenários implementados

| Cenário | Método e caminho | Validações de conteúdo |
| --- | --- | --- |
| Personagem por ID | `GET /characters/1` | ID 1 e nome Goku |
| Lista de personagens | `GET /characters?limit=5` | Cinco itens, IDs positivos e nomes preenchidos |
| Lista de planetas | `GET /planets?limit=5` | Cinco itens, nomes preenchidos e estado de destruição booleano |

Todas as consultas verificam status HTTP 200 e Content-Type JSON. Uma iteração percorre os três caminhos, com pausa de um segundo após cada consulta. Grupos e tags identificam cada endpoint nos resultados.

## Perfil de carga

| Etapa | Duração | Usuários virtuais |
| --- | --- | --- |
| Início | 30 segundos | Mantém 7 |
| Subida | 60 segundos | Sobe de 7 até 92 |
| Sustentação | 60 segundos | Mantém 92 |
| Descida | 60 segundos | Desce de 92 até zero |
| Total | 210 segundos | Pico de 92 |

`startVUs: 7` faz a execução começar com sete usuários. A configuração usa quatro etapas porque a quantidade de etapas não é definida pela folha. `gracefulRampDown` e `gracefulStop` são zero para encerrar a execução no limite de 210 segundos. Iterações em andamento podem ser interrompidas durante a redução de usuários. Inicialização e gravação dos relatórios acrescentam tempo ao comando completo.

Os limites de p90 e falhas são aplicados ao total e a cada endpoint. Além dos critérios de desempenho da prova, o código exige 100% dos checks de conteúdo aprovados para impedir que uma resposta HTTP 200 com dados incorretos seja aceita. Os limites foram definidos antes da execução, seguindo a foto.

## Preparar e executar

Requisitos — Node.js 22 ou superior, npm e k6 2.4.0 instalado. No macOS, o k6 pode ser instalado com `brew install k6`. Consulte também a [instalação oficial](https://grafana.com/docs/k6/latest/set-up/install-k6/).

```bash
k6 version
npm ci
npm run inspect
npm run verify
npm run test:smoke
npm test
open src/output/report.html
```

| Comando | Finalidade |
| --- | --- |
| `npm run inspect` | Conferir as opções, sem enviar requisições |
| `npm run verify` | Conferir a formatação |
| `npm run format` | Formatar o JavaScript |
| `npm run test:smoke` | Uma iteração dos três cenários contra a API local |
| `npm run test:smoke:api` | Uma iteração dos três cenários contra a API pública |
| `npm test` | Carga local completa de 210 segundos |
| `npm run ci` | Formatação, smoke local e carga local completa |

O parâmetro `BASE_URL` permite apontar os mesmos cenários para uma instância autorizada. Por exemplo, a consulta individual ao serviço público é executada por `npm run test:smoke:api`. Execute cargas maiores e chamadas repetidas somente no ambiente autorizado para isso.

## Relatórios e rastreabilidade

O diretório de saída é recriado para cada rodada.

- `src/output/summary.json` contém métricas, checks e resultados dos thresholds.
- `src/output/report.html` contém o dashboard nativo das execuções com duração suficiente.
- `src/output/run.json` identifica alvo, URL, horários UTC, modo smoke e código de saída.

O smoke curto pode gerar apenas JSON e metadados. O relatório completo é gerado pela carga de 210 segundos. Os arquivos de resultado são ignorados pelo Git e publicados como artefatos no Actions. Os relatórios antigos herdados do projeto original foram retirados durante a preparação.

## Resultados observados

Execução local concluída em 30/11/2026, 19:15:45 a 19:19:16 no horário de São Paulo. O ponto de partida do Git era `df4dee2`, com as alterações desta entrega aplicadas localmente. Ambiente de execução — macOS arm64, Node.js 24.13.1 e k6 2.4.0.

| Medição da carga local | Resultado |
| --- | --- |
| Duração configurada | 210 segundos |
| Tempo do processo, incluindo inicialização e exportação | 210,588 segundos |
| Usuários iniciais configurados | 7 |
| Pico observado | 92 |
| Requisições | 11.481 |
| Vazão média | 54,67 requisições por segundo |
| p90 global | 1,308 ms |
| p95 global | 1,656 ms |
| Falhas HTTP | 0% |
| Checks aprovados | 45.924 de 45.924 |
| Iterações completas | 3.765 |
| Iterações interrompidas na redução e no encerramento | 92 |
| Limites globais e por endpoint | Aprovados |

| Endpoint | Requisições | p90 em ms | p95 em ms | Falhas HTTP |
| --- | --- | --- | --- | --- |
| Personagem por ID | 3.857 | 1,340 | 1,777 | 0% |
| Lista de personagens | 3.828 | 1,314 | 1,623 | 0% |
| Lista de planetas | 3.796 | 1,264 | 1,602 | 0% |

As interrupções ocorrem porque os usuários são encerrados sem período de tolerância na descida e no final dos 210 segundos. As requisições já respondidas entram nas métricas, e a quantidade de chamadas por rota pode variar conforme o ponto em que cada iteração foi interrompida.

A API pública também passou no smoke de uma iteração — três requisições e doze checks aprovados. Esse smoke valida as consultas e os dados retornados. A carga de 92 VUs foi executada exclusivamente na instância local.

Como verificação adicional, uma API temporária que devolvia status 200 com um JSON vazio foi reprovada pelo k6 com código 99. As respostas 404 para caminho inexistente e 405 para método incompatível da API local também foram verificadas.

Esta é uma amostra de uma execução em um único Mac, com dados fixos em memória e acesso por loopback. Os valores descrevem esse ambiente de laboratório. As evidências da execução estão em `summary.json`, `run.json` e no relatório HTML.


## GitHub Actions

O workflow [K6 Performance Testing](https://github.com/guilhermegm-2k26/prova04-performace-testing-GuilhermeGoulart/actions/workflows/node.js.yml) executa `npm run ci` a cada push e pull request em `master` ou `main`, além de permitir execução manual. Ele instala Node.js 22 e k6 2.4.0 e publica os arquivos disponíveis no artefato `k6-results`, mesmo quando os testes falham.

A carga completa usa a API local também no runner do GitHub. O job tem limite de dez minutos para instalação, smoke, carga de 3,5 minutos e publicação dos relatórios.

Depois do commit e push, confira o job **Validar cenários e executar carga completa** na aba Actions. Baixe o artefato `k6-results` para consultar a evidência daquela execução. Os resultados locais e os resultados do runner devem ser identificados separadamente.

## Estrutura

- `src/tests/Tests.spec.js` contém cenários, verificações, carga e thresholds.
- `src/fixtures/dragonball-api.json` contém as respostas de referência e sua procedência.
- `scripts/local-api.mjs` implementa as três rotas GET no ambiente controlado.
- `scripts/run-k6.mjs` prepara o ambiente, executa o k6 e registra relatórios e metadados.
- `.github/workflows/node.js.yml` define a pipeline completa.
- `docs/CONTINUAR_PROVA.md` registra o estado da entrega e as instruções de revisão.

## Origem e licença

Fork de [ugioni/k6-performance-testing](https://github.com/ugioni/k6-performance-testing), sob a [licença MIT](LICENSE). O aviso de autoria original foi preservado. O repositório de [omrl](https://github.com/omrl/k6-performance-testing) foi consultado como referência inicial. Os dados de personagens e planetas têm como fonte a Dragon Ball API, com links e data de captura no arquivo de amostras.
