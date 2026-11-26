# **Churrasquinho do Cristo**

Site responsivo de cardápio e pedidos, feito com HTML5, CSS3 e JavaScript puro. Funciona sem instalação ou ferramenta de build: abra `index.html` em um navegador moderno.

## **Estrutura**

- `index.html`: estrutura semântica e pontos de montagem da interface.
- `css/tokens.css`: cores, tipografia e medidas compartilhadas.
- `css/styles.css`: layout responsivo, estados de foco e preferências de movimento.
- `js/data.js`: catálogo, preços, telefone, endereço e configuração dos horários.
- `js/app.js`: filtros, busca, carrinho, validação de dados, revisão e mensagem de pedido para WhatsApp.
- `assets/img/`: local reservado para imagens locais otimizadas.

## **Personalização pelo proprietário**

Edite `js/data.js` para alterar produtos, descrições, preços e imagens. Os preços são demonstrativos. Cada produto precisa de um `id` único, nome, categoria, descrição, preço, endereço de imagem e texto alternativo. A configuração `customPlate` define proteínas, bases, acompanhamentos e o limite de adicionais usados no prato personalizado. O valor do prato é a soma dos preços das escolhas.

Os sabores de sucos e refrigerantes e os tamanhos/preços das garrafas ficam em `beverages`. O cliente escolhe sabor e tamanho ao selecionar a bebida no cardápio. As opções atuais incluem refrigerante em lata de 350 ml, garrafa de 1 litro e de 2 litros; confirme sabores e valores com o estabelecimento antes de publicar. O prato personalizado usa oito opções de proteína, cinco bases e cinco acompanhamentos configuráveis, com até três acompanhamentos por prato.

No objeto `business`, substitua `address` e `hours` pelos dados oficiais e confirme o número `whatsapp` no formato internacional, somente com dígitos. O telefone atual é fictício. A taxa de entrega está em `deliveryFee` e começa em R$ 5,00; a retirada não cobra taxa.

Para mostrar o estado aberto/fechado com base no relógio local do dispositivo, preencha `schedule` com os dias da semana (domingo `0` a sábado `6`) e horários de 24 horas:

```js
schedule: [
  { day: 1, open: '18:00', close: '23:00' },
  { day: 2, open: '18:00', close: '23:00' }
]
```

Sem agenda configurada, o cabeçalho informa que o horário precisa ser confirmado; isso não representa o estado real do estabelecimento.

## **Carrinho e finalização da compra**

O carrinho atual e o último pedido ficam no `localStorage` do navegador. O cliente pode alterar quantidades, remover itens, limpar com confirmação, montar um prato com proteína, base e acompanhamentos, revisar subtotal e total e repetir o último pedido. Para finalizar, informa nome e telefone, seleciona retirada ou entrega e, no caso de entrega, preenche endereço e referência. A tela de revisão mostra os dados e o cálculo antes de abrir o WhatsApp com a mensagem pronta. O cliente ainda precisa enviar a mensagem no WhatsApp; o site não recebe pedidos nem pagamentos.

## **Imagens e conexão**

As imagens do catálogo e do destaque usam URLs do Unsplash com parâmetros de tamanho e qualidade. Elas precisam de conexão à internet e podem ser substituídas por arquivos WebP locais em `assets/img/` para maior controle e disponibilidade. As fontes Poppins e Inter também são carregadas do Google Fonts; fontes de sistema são usadas como alternativa.

## **Acessibilidade e uso**

A interface inclui navegação por teclado, foco visível, link para pular ao conteúdo, textos alternativos, anúncios de status, botões com área de toque adequada, layout adaptável, suporte a zoom e respeito a `prefers-reduced-motion`. Recomenda-se verificar contraste e operação com tecnologias assistivas após alterações de identidade visual.

## **Dados ainda necessários**

- Endereço físico oficial.
- Dias e horários reais de funcionamento.
- Número oficial de WhatsApp para pedidos e contato.
- Endereço oficial para retirada.
- Confirmação dos preços, disponibilidade e descrições.
- Fotografias próprias dos produtos, caso o estabelecimento prefira não usar fotos de demonstração.
