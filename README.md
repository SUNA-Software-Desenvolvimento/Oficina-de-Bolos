# Oficina de Bolos: novo site

Este repositório traz a nova presença digital da Oficina de Bolos (São Luís – MA, desde 2003). O projeto usa React 19, TypeScript, Vite e Tailwind CSS 4.

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # checagem de tipos + build de produção em dist/
npm run lint     # oxlint
```

## Status por fase

| Fase | Escopo | Status |
|---|---|---|
| 1 | Identidade visual + landing page | **Pronta** |
| 2 | Catálogo digital | **Cardápio real integrado** (tortas, doces, salgados, bebidas). As abas por categoria mostram o cardápio completo, com sabores e opções. Ainda faltam a busca e uma página dedicada ao catálogo |
| 3 | Configurador "Monte sua torta" | **Pronto**. São 8 etapas com as regras do cardápio oficial, preço atualizado a cada escolha, validação, opção de voltar e alterar, e resumo final |
| 4 | Carrinho, checkout, fila de pedidos | O carrinho funciona e envia o pedido por WhatsApp. **Fila, agendamento e status dependem de backend** |
| 5 | Painel administrativo e integrações | Os tipos em `src/data/types.ts` já são o contrato da futura API |
| 6 | Testes, acessibilidade, otimização | A base está aplicada (ver "Qualidade"). A auditoria completa fica para a fase 6 |

## O que é real, o que é provisório e o que depende de integração

**Cardápio oficial** (`src/data/catalog.ts`, enviado em 03/12/2026)
- **Tortas clássicas** (R$ 85/kg) com a tabela de peso, pessoas e preço, e o configurador: massa branca ou chocolate, cobertura (o brigadeiro branco só vai com a massa branca), de 1 a 2 recheios entre 12 sabores, decoração lateral, decoração superior (com variação branco/preto ou rosas/pitangas) e opcionais sem custo. O configurador também mostra os sabores que "combinam" com cada massa, como indicado no cardápio.
- **Tortas especiais** (R$ 100/kg) com os 9 sabores e os avisos de 48h de antecedência, sinal de 50% e regra de desistência. Esses avisos aparecem no produto e na mensagem do WhatsApp.
- **Salgados:** 17 itens (fritos, assados e empadas). **Doces:** fatias de torta e docinho. **Bebidas:** 20 itens, incluindo dois tipos de suco com sabores e opção com ou sem leite.
- Correções de digitação aplicadas: "Golaba" virou Goiaba, "Macarujá" virou Maracujá e "Dell Vale" virou Del Valle.

**Funcional**
- Carrinho com sabores, pesos, quantidades, observações, loja responsável, retirada ou entrega, e marcação de preço aproximado para as tortas.
- Torta montada no configurador, que vai para o carrinho com todos os detalhes.
- Envio ao WhatsApp da loja com o pedido completo já escrito.
- Status de loja aberta ou fechada no fuso de São Luís, mais ligar, mapa e botão flutuante.

**Provisório**
- **Ilustrações** no lugar de fotos. Quando um produto receber `image`, a foto substitui a ilustração automaticamente.
- **Seleção de "Mais pedidos"** (`featured: true`). Foi uma escolha nossa e precisa ser confirmada pela Oficina com os itens que realmente mais saem.

**Depende de backend**
- Fila de pedidos, identificador, agendamento, capacidade e status. Nada disso é simulado: o site deixa claro que o pedido só vale após a confirmação da loja.

## Pendências com a Oficina

1. **Bolos.** O cardápio enviado não tem bolos. A categoria continua na página com um aviso para falar com a loja.
2. **Pesos das tortas especiais.** O cardápio só informa R$ 100/kg. O site usa a mesma tabela de pesos das clássicas (de 1,6 a 6 kg), o que precisa ser confirmado.
3. **Decoração da torta clássica.** O site permite 1 opção lateral e 1 superior. Confirmar se o cliente pode escolher mais de uma.
4. **Sabores do docinho** ("confira sabores").
5. **Itens mais pedidos**, de verdade.
6. **Fotos dos produtos.**
7. **WhatsApp de cada unidade.** Hoje as três lojas usam o número geral, e a mensagem identifica a unidade.
8. **Regras operacionais:** antecedência das tortas clássicas, capacidade diária, área e taxa de entrega, formas de pagamento e forma de cobrança do sinal.
9. **Redes sociais e e-mail.**
10. **Logo em vetor (SVG/AI).**

## Estrutura

```
src/
  data/          tipos e dados (contrato da futura API)
    types.ts     Product, Category, Unit, PieBuilderStep, OrderStatus…
    catalog.ts   categorias, cardápio oficial, regras do configurador de tortas
    units.ts     unidades reais e horários
    company.ts   dados institucionais e canais atuais
    navigation.ts
  lib/           regras puras: horários/fuso, WhatsApp, formatação
  store/         estado global (carrinho, diálogos)
  hooks/         reveal na rolagem, media query
  components/
    brand/       logo vetorizada, calda de chocolate, ilustrações
    ui/          Button, Sheet (dialog acessível), selo Exemplo
    layout/      Header, Footer, botão flutuante
    overlays/    carrinho, detalhes do produto, configurador de torta, escolha de loja
    units/       status aberto/fechado
  sections/      Hero, Categorias, Mais pedidos, Monte sua torta, História, Lojas
DESIGN.md        sistema de design (paleta, tipografia, componentes, regras)
```

## Arquitetura proposta para as fases 4–5

- **Backend:** API REST (sugestão: Django + Django REST Framework + PostgreSQL) com os modelos `Category`, `Product`, `ProductOption`, `PieBuilderOption`, `Unit`, `OpeningHours`, `CapacitySlot`, `Order`, `OrderItem` e `OrderStatusEvent`.
- **Pedido antecipado:** o pedido é aceito 24h por dia com status `recebido`, número sequencial por loja e carimbo de data e hora. A confirmação (`aguardando_confirmacao` → `confirmado`) só acontece dentro do horário da loja e respeitando a capacidade do dia e do horário escolhidos.
- **Permissões:** o administrador gerencia tudo. Os funcionários veem e alteram apenas os pedidos da própria unidade.
- **Frontend:** os arquivos em `src/data` passam a vir de `GET /api/...` com os mesmos tipos. Os componentes não mudam.
- **WhatsApp:** continua como canal de contato. O link de pedido passa a incluir o número do pedido registrado.

## Qualidade aplicada

- Semântica (landmarks, headings em ordem, `<dialog>` nativo com foco preso e Esc), link "Pular para o conteúdo", foco visível e áreas de toque de 44px ou mais.
- Contraste AA em todos os textos. O vermelho de botão é `#B83D17` (5,6:1 com branco).
- Movimento só com `transform` e `opacity`, desligado com `prefers-reduced-motion`.
- Fontes locais (`@fontsource`), ilustrações em SVG (sem imagens pesadas) e um único JS de cerca de 106 KB gzip.
- SEO: `lang="pt-BR"`, title e description, Open Graph, canonical e JSON-LD `Bakery`.
