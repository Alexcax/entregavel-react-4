# Entregável React 4

Alexsander Costa

## Reflexão

Sem o array de dependências, o efeito roda depois de cada renderização que o React aplica. Com `[]`, sua execução fica associada à montagem, com um ciclo extra de verificação no Strict Mode em desenvolvimento. No lifting state up, o ancestral comum guarda o estado e fornece dados e funções via props. Os filhos chamam essas funções para solicitar atualizações e recebem os dados atualizados do pai.
