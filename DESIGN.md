# Design System: Oficina de Bolos

## 1. Tema visual e atmosfera

O site deve parecer uma confeitaria artesanal de bairro, com receita de família e balcão conhecido, que agora atende bem também pelo celular. O clima é acolhedor e caprichado, sem ser rústico nem "boutique" de luxo.

A ideia central é o **caderno de receitas da família**, de onde saem os produtos, segundo o site atual. Ela aparece em três lugares: na manchete ("Do caderno da família para a sua mesa"), no papel pautado da seção Nossa história e no tom das anotações.

- **Densidade:** 4/10, equilibrada, com bastante respiro entre as seções.
- **Variação de layout:** 7/10. Os blocos são assimétricos, com ancoragens diferentes em cada seção.
- **Movimento:** 5/10. CSS fluido, revelações suaves na rolagem e um único movimento contínuo (o bolo do hero flutua de leve).

O elemento decorativo próprio da marca é a **calda de chocolate escorrendo**, desenhada em SVG. Ela aparece no topo do hero e na passagem para o rodapé. Não usamos PNG de banco de imagens.

## 2. Paleta e papéis

A paleta foi derivada da logo original: chocolate `#754B27`, cereja `#F15C28` e pêssego `#F6D5B5`.

| Token | Hex | Papel |
|---|---|---|
| **Baunilha** `vanilla-50` | `#FCF5EC` | Fundo predominante da página |
| **Miolo** `crumb` | `#FFFBF6` | Superfícies, cards e painéis (branco quente) |
| **Pêssego** `peach-200` / `peach-100` | `#F6D5B5` / `#FAE6D2` | Campo da logo, faixa do "Monte sua torta" e fundos de ilustração |
| **Chocolate da logo** `cocoa-700` | `#754B27` | Marca, ícones e detalhes |
| **Chocolate amargo** `cocoa-900` | `#3A2213` | Faixas escuras (Mais pedidos, rodapé) e calda |
| **Espresso** `ink` | `#24140A` | Texto principal. Nunca usar preto puro |
| **Cacau suave** `ink-soft` | `#6B4A33` | Texto secundário (contraste 7,3:1 sobre a baunilha) |
| **Caramelo** `caramel-400` | `#D39A5B` | Elementos secundários e detalhes sobre o chocolate |
| **Vermelho queimado** `cherry-600` | `#B83D17` | **Único acento**: CTA principal e estados ativos. Texto branco com contraste de 5,6:1 |
| **Cereja da logo** `cherry-400` | `#F15C28` | Só decorativo (cerejas, foco de teclado). Não serve de fundo para texto pequeno |

Regras:
- O vermelho queimado é reservado para a ação principal ("Fazer pedido") e para os estados ativos.
- Não usar gradientes chamativos. O único gradiente permitido é o sombreado tonal dentro das ilustrações.

## 3. Tipografia

- **Títulos:** *Fraunces* (variável, eixo SOFT 100). É uma serifada expressiva com terminais arredondados, como glacê. Peso 500–600, tracking −2%, entrelinha 1,04 e `text-wrap: balance`.
- **Texto, navegação e dados:** *Plus Jakarta Sans* (variável). Corpo em 16–17px, entrelinha 1,6 e no máximo cerca de 65 caracteres por linha.
- **Escala:** H1 `clamp(2.6rem, 6.4vw, 5.6rem)` · H2 `clamp(2rem, 4vw, 3.4rem)` · H3 1.5rem · corpo 1rem · legendas 0.8125rem (mínimo).
- Os rótulos de seção ficam em caixa normal, sem caixa-alta espaçada.
- As fontes são servidas localmente (`@fontsource`), sem depender do Google Fonts.

## 4. Componentes

- **Botões:** pílulas (`rounded-full`) com área de toque mínima de 44px.
  - Primário: vermelho queimado sobre texto miolo, com o ícone dentro de um círculo próprio (*button-in-button*). No hover, o ícone desliza na diagonal. Ao clicar, o botão vai para `scale(.98)`.
  - Secundário: contorno de chocolate. Terciário: link sublinhado com seta.
- **Cards de produto:** usam casca dupla, com o `.shell` externo (tom chocolate a 6% e linha fina) envolvendo o `.core` interno (miolo, raio concêntrico de 2rem − 6px). A sombra é difusa e tingida de chocolate, nunca cinza.
- **Selo "Exemplo":** pílula tracejada que aparece em todo item demonstrativo. É obrigatória enquanto `source: 'demo'`.
- **Status da loja:** ponto verde-oliva para "Aberta agora" e cacau para "Fechada · abre amanhã às 9h". O status é calculado no fuso de São Luís.
- **Formulários:** rótulo acima do campo, erro abaixo, foco com anel cereja e inputs em 16px para o iOS não dar zoom.
- **Gavetas e diálogos** (carrinho, detalhes, escolha de loja): painel em miolo sobre um véu de chocolate a 50%. Fecham com Esc, clique fora ou o botão "Fechar", e devolvem o foco ao elemento de origem.

## 5. Layout

- O conteúdo tem largura máxima de 1240px. As faixas de cor ocupam a largura toda.
- **Hero:** composição editorial deslocada. Manchete no alto à esquerda, ilustração grande à direita e abaixo, passando por trás da calda. Os CTAs ficam embaixo à esquerda.
- **Categorias:** bento assimétrico, com Bolos ocupando uma célula grande e as outras três em células menores. Nada de quatro cards iguais em fila.
- **Mais pedidos:** faixa de chocolate, abas por categoria e carrossel horizontal com *scroll-snap*.
- **Nossa história:** papel pautado (a única troca de material da página), com o ano "2003" em tamanho grande.
- **Unidades:** lista selecionável à esquerda e painel de detalhes da loja à direita.
- Abaixo de 768px, tudo vira uma coluna única. Usar `min-h-[100dvh]` em vez de `h-screen`.

## 6. Movimento

- Curvas: `cubic-bezier(0.32, 0.72, 0, 1)` para interface e `cubic-bezier(0.22, 1, 0.36, 1)` para revelações.
- Revelação na rolagem com IntersectionObserver: o elemento sobe 2.5rem, sai de um blur de 6px e ganha opacidade em 900ms.
- Header: começa em linha cheia e, ao rolar, vira uma ilha flutuante com blur.
- Menu mobile: o hambúrguer se transforma em X, o menu abre em tela cheia e os links entram em cascata.
- Animar só `transform` e `opacity`. Tudo é desligado com `prefers-reduced-motion`.

## 7. Proibido

- Preto puro, roxo, neon, brilho externo e texto com gradiente.
- Inter, Roboto, Arial ou serifadas genéricas.
- Emojis como ícones. Usar Phosphor (traço *light/regular*).
- Fotos de banco com marca d'água, imagens que não sejam de confeitaria e fotos de bolos de outras marcas.
- Depoimentos, números, prêmios, produtos ou preços inventados. Todo dado demonstrativo leva o selo "Exemplo".
- Botões sem função, fila ou confirmação de pedido simuladas sem backend, e textos como "Role para explorar".
- Clichês de copy como "eleve", "experiência única", "revolucione" e "sem igual".
