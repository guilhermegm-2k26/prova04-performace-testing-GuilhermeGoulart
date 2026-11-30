# Prompt para continuar a prova 04

Copie o texto abaixo para o Codex aberto neste projeto durante a prova. Se receber um enunciado novo, envie junto para que ele tenha prioridade sobre as suposições iniciais.

---

Continue a prova 04 de testes de performance neste projeto local.

Pasta do projeto — `/Users/guilherme/desenv/projetos/faculdade/prova04-performace-testing-GuilhermeGoulart`.

Repositório — `https://github.com/guilhermegm-2k26/prova04-performace-testing-GuilhermeGoulart`.

A conta correta é `guilhermegm-2k26`, vinculada ao e-mail `guilhermegm2k26@gmail.com`. O projeto é um fork de `ugioni/k6-performance-testing`.

Primeiro leia as instruções locais, o README e o estado do Git. Preserve minhas alterações e meus commits. Faça todas as mudanças localmente e deixe a revisão, o commit e o push comigo.

A base já tem k6 2.4.0 instalado no Mac, Prettier, comandos npm, um smoke, uma carga inicial de cerca de 20 segundos com pico de dois usuários, exportação JSON e dashboard HTML nativos. O teste inicial consulta `GET https://dragonball-api.com/api/characters/1` e verifica status 200, Content-Type JSON, ID 1 e nome Goku. A carga, os limites e o alvo são provisórios. O workflow inicial executa formatação e smoke e publica os resultados disponíveis. O Sonar está fora do escopo desta prova.

O repositório `https://github.com/omrl/k6-performance-testing` foi fornecido como referência. Ele testa três caminhos e usa etapas de 30 segundos até 3 usuários, 1 minuto até 10 e 30 segundos até zero, com pausas. A imagem da conversa sugere seguir esse estilo e permite ajustar a carga, mas não traz um enunciado formal nem define site obrigatório.

Finalize a entrega com os passos abaixo.

1. Confira o enunciado que eu enviar e faça uma lista objetiva do que ele exige. Quando algum detalhe não estiver especificado, use uma escolha pequena e justificável e registre a suposição. Evite perguntar por decisões rotineiras.
2. Confirme a Dragon Ball API como alvo caso o enunciado permita. A base é `https://dragonball-api.com/api`. Os GETs `/characters/1`, `/characters?limit=5` e `/planets?limit=5` foram consultados individualmente com sucesso durante a preparação. Confira os dados atuais e a documentação em `https://dragonball-api.com/api-docs`. Verifique a permissão e os limites do serviço antes de executar carga repetida ou aumentá-la. A regra de não repetir APIs depende do enunciado.
3. Se o enunciado não determinar a quantidade, implemente três cenários ou caminhos relevantes com checks específicos de status e conteúdo, tags identificáveis e pausa entre requisições. Use o estilo do colega como referência e adapte o código deste projeto.
4. Configure a carga final de acordo com a permissão e os limites do alvo. O exemplo do colega usa até 10 usuários virtuais em cerca de dois minutos, mas a carga deve ser adequada à API escolhida. Diferencie a subida gradual de uma etapa que mantém a mesma quantidade de usuários. Registre a carga autorizada antes de executar o teste. Se a carga desejada não for permitida no serviço público, use uma instância de teste controlada e autorizada.
5. Defina limites justificáveis para duração, falhas HTTP e checks, incluindo medições por cenário quando úteis. Investigue falhas antes de alterar um limite. Registre tanto resultados aprovados quanto falhas observadas.
6. Preserve os comandos `npm run inspect`, `npm run verify`, `npm run format`, `npm run test:smoke`, `npm test` e `npm run ci`, ajustando-os se necessário para a suíte final. Mantenha geração de `src/output/summary.json` e `src/output/report.html` nas execuções com amostras suficientes e elimine resultados antigos antes de uma nova rodada.
7. Execute, em sequência, `k6 version`, `npm ci`, `npm run inspect`, `npm run verify` e `npm run test:smoke`. Execute `npm test` depois de verificar a autorização e os limites da carga do alvo. Corrija os problemas encontrados e repita apenas as verificações afetadas. Se precisar formatar, rode `npm run format` e confira novamente.
8. Revise o workflow do Actions para a versão final e para a publicação das evidências, respeitando os limites do serviço e a permissão para chamadas repetidas. Explique que a versão atualizada do workflow só poderá ser validada remotamente depois do meu commit e push. Se a carga completa ficar manual, documente como acioná-la.
9. Atualize o README com objetivo, site escolhido, cenários, perfil de carga, critérios de aprovação, comandos e uma tabela de resultados reais. Registre duração, requisições, p95, percentual de erros e checks. Identifique a execução que originou os números e deixe claros os limites da amostra.
10. Ao terminar, abra o relatório HTML no meu navegador, confira o diff e me entregue um resumo das alterações, das validações e das pendências. Mantenha licença e autoria original. Deixe os arquivos prontos para eu revisar no VS Code e me mostre os comandos de Git para eu mesmo fazer o commit e o push.

---

## Comandos de consulta

```bash
cd /Users/guilherme/desenv/projetos/faculdade/prova04-performace-testing-GuilhermeGoulart
k6 version
npm ci
npm run inspect
npm run verify
npm run test:smoke
npm test
open src/output/report.html
git status
git diff
```

Depois de revisar os arquivos, execute você mesmo os comandos de commit e push.

```bash
git add README.md package.json package-lock.json scripts src .github docs .gitignore
git diff --cached
git commit -m "Prepara base da prova 04 de performance com k6"
git push -u origin master
```

Para a conclusão da prova, escolha uma mensagem que descreva os cenários e a validação final. Se a branch tiver mudado, use o nome indicado por `git branch --show-current`.
