# Lanchonete da Vi

**Nota:** Este projeto foi inicialmente desenvolvido para um cliente. Contudo, por razões pessoais, o mesmo não pôde prosseguir. Portanto, com prévia autorização, o deixo como um projeto em portfólio para demonstrar minhas competências técnicas. Estarei dando continuidade ao mesmo nos próximos dias.

## Objetivo do Projeto

Este projeto foi solicitado com a necessidade de reduzir os custos da empresa de fastfood de um cliente, que tinha um gasto mensal com uma plataforma terceirizada para lidar com seu meu e seus pedidos.  

O projeto conta com uma página inicial onde os usuários podem selecionar e pesquisar os itens disponíveis no cardápio, e realizar e acompanhar o status de seu pedido.
O painel administrativo ([`/painel`](https://lanchonetedavi.com.br/painel)) permite funcionários a gerenciarem os pedidos e os itens e categorias do menu, também permite que administradores gerencie os perfis e valores de frete para cada região/endereço.  

Note que o projeto não possui integração com nenhum Gateway de pagamento, uma vez que os pagamentos deverão ser realizados fisicamente no momento da entrega (como me foi solicitado).

## Tecnologias Utilizadas

### Stack

- **Ecossistema:** `Node.Js`
- **Framework:** `Next.js` (Full-Stack)
- **Linguagem:** `TypeScript`
- **Bibliotecas:** `React`, `TailwindCSS`, `Zod`
- **Tecnologias:** `Supabase`, `PostgreSQL`
- **Abordagens utilizadas:** `Server Actions`, `SSR`, `ISR`

## Aprendizado Técnico

Este projeto me motivou à dar início a minha carreira como desenvolvedor. Posso dizer que este foi meu primeiro contato com o mundo real, na prática, mão na massa, e além de tudo completamente autônomo. Tive que pegar o conhecimento que eu havia construído ao longo dos últimos anos e juntar com mais muitas horas de estudos e pesquisas para alcançar o resultado atual.

### Estruturação de um projeto FullStack

Utilizar `Next.js` para aplicações FullStack ajuda muito nos tempos modernos. O `App Router` facilita a criação de rotas, assim como a implementação de Server Components (`SSR` &#x2500; *Server-Side Rendering*) e o uso de `ISR` (*Incremental Static Regeneration*), abordagens necessárias para a criação de páginas dinâmicas e eficientes.  

Neste projeto tive que aprender a lidar com a pasta [/src/app](/src/app/), que lida exatamente com isso. Nela estão contidas a página principal e o painel, assim como as principais `Server Actions` para realização de pedidos e gestão.  

Também aprendi a estruturar os outros caminhos da pasta [/src](/src/), onde estão organizados os [componentes](/src/components/), [utilitários](/src/hooks/) (`hooks`) e [bibliotecas internas](/src/lib/) (`lib`).

#### [src/components:](/src/components/)

> Armazena os componentes do website divididos entre duas categorias simples.
>
> - [components/ui](/src/components/ui/) são elementos básicos, utilizados (geralmente mais de uma vez) para auxiliar na criação de outros componentes;
> - [components/features](/src/components/features/) incluem todos os elementos compostos (telas, cards/modais, listas);
> - Adicionalmente, os arquivos fora de pastas são componentes principais, que integram a utilização de diversos componentes mais simples.

#### [src/hooks:](/src/hooks/)

> `Hooks` são utilizados para facilitar a integração de alguns sistemas específicos. Funcionam interceptando, propositalmente, partes específicas do código a depender da sua função.
>
> - [useCEPInput](/src/hooks/useCEPInput.ts) &#x2500; Quando corretamente integrado à campos de CEP, possibilita a formatação e a busca automática de CEPs (que retorna o endereço completo) a partir da API do ViaCEP (integrada na função `fetchCEP` do arquivo [src/lib/cep.ts](/src/lib/cep.ts));
> - [useLocalStorage](/src/hooks/useLocalStorage.ts) &#x2500; Auxilia na integração do `LocalStorage` (armazenamento local do navegador do usuário), sistema imprescindível para o funcionamento dessa plataforma (uma vez que as informações básicas do pedido são salvas nele);
> - [usePhoneInput](/src/hooks/usePhoneInput.ts) &#x2500; Permite a formatação automática de campos (`<input/>`) de telefone.

#### [src/lib:](/src/lib/)

> A pasta `lib` abriga grande parte da lógica do sistema. Sua subpasta [`lib/queries`](/src/lib/queries/) armazena as requisições de leitura (como um HTTP `GET`), diferentemente de [`app/actions`](/src/app/actions/) que guarda as requisições de mutação (requisições de criação, alteração e deleção do banco de dados &#x2500; como métodos HTTP `POST` / `PATCH` / `DELETE`).
>
> Ela também guarda a lógica de conexão com o `Supabase` ([lib/supabase](/src/lib/supabase/)), esquemas e campos ([lib/schemas](/src/lib/schemas/) e [lib/validation](/src/lib/validation/), respectivamente) de validação, e utilitários da API interna ([lib/api](/src/lib/api/)), além de outras funcionalidades extras (busca de CEP e utilitários para strings e números).
