# Revisão final da prova 04

O projeto foi concluído localmente a partir dos critérios fotografados em 30/11/2026. O commit e o push são realizados pelo autor.

## Estado implementado

- Três GETs com dados da Dragon Ball API — personagem por ID, lista de personagens e lista de planetas.
- Carga em API local controlada, conforme confirmação de que esse ambiente é permitido pelo professor.
- Início com 7 VUs, pico de 92 VUs e etapas somando 210 segundos.
- Etapas de 30 segundos com 7, 60 segundos até 92, 60 segundos mantendo 92 e 60 segundos até zero.
- Thresholds globais e por endpoint de `p(90)<6800` e `rate<0.25` para falhas HTTP.
- Checks de status, Content-Type e conteúdo, com aprovação de 100% exigida como verificação funcional adicional.
- Workflow de push, pull request e execução manual com formatação, smoke, carga completa e publicação de artefatos.

Os números (3), (3) e (4) da foto foram interpretados como pesos de avaliação. A soma é dez pontos. A folha não define a quantidade de etapas ou de rotas. Os dados reais da API estão identificados com a origem e a data em `src/fixtures/dragonball-api.json`. O desempenho medido na carga corresponde ao servidor local.

## Prompt para revisar após o commit e push

Copie o texto abaixo para o Codex.

---

Revise a entrega da prova 04 em `/Users/guilherme/desenv/projetos/faculdade/prova04-performace-testing-GuilhermeGoulart`, repositório `https://github.com/guilhermegm-2k26/prova04-performace-testing-GuilhermeGoulart`.

Use a conta GitHub `guilhermegm-2k26`. Leia o README, o estado do Git e as instruções locais, preservando minhas alterações. Confira o commit mais recente e a execução correspondente do GitHub Actions. O commit e o push continuam sob minha responsabilidade.

Os critérios oficiais fotografados exigem início com 7 VUs, máximo de 92, duração total configurada de 210 segundos, p90 abaixo de 6.800 ms e menos de 25% de falhas HTTP. A pipeline executando é obrigatória. O professor permite API local, conforme minha confirmação durante a implementação.

Os três cenários GET usam uma instância local com respostas capturadas da Dragon Ball API. A medição de desempenho é desse ambiente local. A API pública só foi consultada individualmente para verificar os caminhos e dados. Preserve essa identificação nos relatórios.

Confirme que o Actions rodou o `npm run ci` completo com o mesmo commit, e confira o artefato `k6-results`, os thresholds, o início e o pico de VUs e a duração configurada. Se houver falha, investigue os logs e corrija a causa localmente. Execute novamente apenas o necessário. Não altere os limites para forçar aprovação.

Se precisar validar no Mac, use `k6 version`, `npm ci`, `npm run inspect`, `npm run verify`, `npm run test:smoke` e `npm test`. O `npm run ci` já inclui formatação, smoke e carga completa. Cada execução recria os resultados. Preserve os registros que precisar comparar antes de iniciar outra rodada.

Confira `src/output/summary.json`, `src/output/run.json` e `src/output/report.html`. Abra o relatório no navegador e atualize o README apenas com métricas realmente observadas, identificando local de execução, commit e horário. Entregue o resultado da pipeline e eventuais pendências de forma objetiva.

---

## Comandos para revisão e envio

No terminal da pasta do projeto, revise as alterações e prepare o commit manualmente.

```bash
git status
git diff
git add README.md package.json scripts src .github docs
git diff --cached
git commit -m "Conclui prova 04 com carga de 7 a 92 VUs em 210 segundos"
git push origin master
```

Depois, acompanhe a execução do mesmo commit na aba Actions. A aprovação local e a aprovação da pipeline são evidências de ambientes distintos.
