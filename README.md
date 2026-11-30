# Prova 04 — Testes de performance com k6

Autor da entrega — Guilherme Goulart.

Repositório — [guilhermegm-2k26/prova04-performace-testing-GuilhermeGoulart](https://github.com/guilhermegm-2k26/prova04-performace-testing-GuilhermeGoulart).

## Etapa atual

Base inicial preparada para continuar durante a prova. O teste implementado consulta `GET https://dragonball-api.com/api/characters/1` na Dragon Ball API e verifica status HTTP 200, Content-Type JSON, ID 1 e nome Goku. As rotas estão descritas na [documentação oficial](https://dragonball-api.com/api-docs).

O alvo e os limites são provisórios. A conclusão depende do enunciado, da implementação dos cenários definitivos, da carga escolhida e da análise dos resultados. O [prompt de continuação](docs/CONTINUAR_PROVA.md) registra essas pendências e os comandos de trabalho.

## API selecionada

A escolha provisória é a [Dragon Ball API](https://web.dragonball-api.com/documentation). A base de URL é `https://dragonball-api.com/api`. As três consultas abaixo foram conferidas individualmente e responderam com HTTP 200 e JSON válido.

| Consulta GET | Situação |
| --- | --- |
| `/characters/1` | Implementada na base inicial, consulta o Goku |
| `/characters?limit=5` | Candidata para listar personagens durante a prova |
| `/planets?limit=5` | Candidata para listar planetas durante a prova |

A consulta individual confirma o funcionamento das rotas. Os limites e a permissão para a carga definitiva ainda precisam ser verificados antes de aumentar o tráfego ou ativar execuções repetidas. A regra acadêmica sobre repetir APIs depende do enunciado.


## Preparar o ambiente

Requisitos — Node.js 22 ou superior, npm e o executável do k6. A instalação do npm instala o Prettier usado na formatação.

No macOS, instale o k6 com Homebrew caso ainda seja necessário.

```bash
brew install k6
k6 version
npm ci
```

Neste projeto, o k6 usado como referência é o 2.4.0. A instalação já foi realizada no Mac do autor. Para outros sistemas, consulte a [instalação oficial](https://grafana.com/docs/k6/latest/set-up/install-k6/).

## Comandos

| Comando | Finalidade |
| --- | --- |
| `npm run inspect` | Conferir o script e suas opções sem enviar requisições ao alvo |
| `npm run verify` | Conferir a formatação |
| `npm run format` | Formatar os arquivos JavaScript |
| `npm run test:smoke` | Executar uma iteração com um usuário virtual |
| `npm test` | Executar a carga inicial de aproximadamente 20 segundos |
| `npm run ci` | Conferir a formatação e executar o smoke |

```bash
npm run inspect
npm run ci
npm test
open src/output/report.html
```

O último comando abre o relatório no macOS. Em outros sistemas, abra o arquivo pelo explorador de arquivos.

## Carga inicial

| Etapa | Duração | Alvo de usuários virtuais |
| --- | --- | --- |
| Subida inicial | 5 segundos | 1 |
| Aumento gradual | 10 segundos | 2 |
| Descida | 5 segundos | 0 |

Cada iteração faz uma requisição GET para `/characters/1` e uma pausa de um segundo. O número de usuários varia gradualmente até o alvo de cada etapa. O teste pode precisar de alguns segundos adicionais para concluir iterações em andamento.

Os limites iniciais exigem menos de 5% de falhas HTTP, p95 de duração das requisições abaixo de 2 segundos e mais de 95% dos checks aprovados. Eles servem à preparação do laboratório e devem ser revistos conforme o enunciado e o ambiente escolhido.

## Relatórios

O comando de execução recria os arquivos de resultado para cada rodada.

- `src/output/summary.json` contém as métricas do teste mais recente.
- `src/output/report.html` contém o relatório nativo do k6 quando a execução fornece amostras suficientes.

O smoke de uma iteração pode gerar apenas o JSON, pois a duração é insuficiente para o dashboard. Esses arquivos são gerados localmente e ficam fora do controle de versão. Os relatórios antigos herdados do projeto original foram retirados desta base para que as evidências correspondam às novas execuções.

## GitHub Actions

O workflow [K6 Performance Testing](https://github.com/guilhermegm-2k26/prova04-performace-testing-GuilhermeGoulart/actions/workflows/node.js.yml) está preparado para pushes e pull requests nas branches `master` e `main`, além de execução manual. Ele instala as dependências, confere a formatação, executa o smoke e publica os resultados disponíveis no artefato `k6-results`.

Ao concluir os cenários, revise a execução de carga do workflow conforme o enunciado. A base usa testes locais do k6 e relatórios no Actions.

## Próximos passos da prova

- Conferir o enunciado e confirmar a Dragon Ball API como alvo.
- Implementar e validar os cenários exigidos. A referência do colega usa três caminhos, mas a foto não define uma quantidade obrigatória.
- Definir carga, pausas, validações de conteúdo e limites por cenário.
- Executar a suíte final e documentar as métricas observadas.
- Revisar o diff e fazer o commit e o push manualmente.

## Estrutura

- `src/tests/Tests.spec.js` contém o teste inicial e as opções de carga.
- `scripts/run-k6.mjs` prepara o diretório de saída e executa o k6 com exportação de relatórios.
- `src/output/` recebe os resultados de cada execução.
- `.github/workflows/node.js.yml` contém a execução inicial no Actions.
- `docs/CONTINUAR_PROVA.md` contém o prompt para concluir a entrega.

## Origem e licença

Fork de [ugioni/k6-performance-testing](https://github.com/ugioni/k6-performance-testing), sob a [licença MIT](LICENSE). O aviso de autoria original foi preservado. O repositório de [omrl](https://github.com/omrl/k6-performance-testing) foi consultado como referência de estrutura e carga.
