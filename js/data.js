/* Dados comerciais demonstrativos: confirme e substitua com o proprietário. */
window.CHURRASQUINHO_DATA = {
  business: {
    name: 'Churrasquinho do Cristo',
    city: 'Sena Madureira - AC',
    whatsapp: '5568999999999',
    deliveryFee: 5,
    address: 'ENDEREÇO A PREENCHER PELO PROPRIETÁRIO',
    hours: 'HORÁRIO A PREENCHER PELO PROPRIETÁRIO',
    schedule: []
  },
  customPlate: {
    name: 'Prato personalizado',
    proteinIds: ['carne', 'frango', 'coracao', 'linguica', 'queijo', 'bacon', 'medalhao', 'misto'],
    baseIds: ['arroz', 'baiao', 'macaxeira', 'batata-frita', 'feijao-tropeiro'],
    extraIds: ['farofa', 'vinagrete', 'salada', 'molho-da-casa', 'pao-de-alho'],
    maxExtras: 3
  },
  beverages: {
    sodaFlavors: [
      { id: 'coca-cola', name: 'Coca-Cola' },
      { id: 'guarana', name: 'Guaraná' },
      { id: 'fanta-laranja', name: 'Fanta Laranja' },
      { id: 'sprite', name: 'Sprite' }
    ],
    sodaSizes: [
      { id: 'lata', label: 'Lata · 350 ml', price: 6 },
      { id: '1-litro', label: 'Garrafa · 1 litro', price: 10 },
      { id: '2-litros', label: 'Garrafa · 2 litros', price: 14 }
    ],
    juiceFlavors: [
      { id: 'laranja', name: 'Laranja' },
      { id: 'acerola', name: 'Acerola' },
      { id: 'maracuja', name: 'Maracujá' },
      { id: 'cupuacu', name: 'Cupuaçu' }
    ],
    juicePrice: 6
  },
  categories: [
    { id: 'todos', label: 'Todos' },
    { id: 'espetinhos', label: 'Espetinhos' },
    { id: 'acompanhamentos', label: 'Acompanhamentos' },
    { id: 'bebidas', label: 'Bebidas' }
  ],
  products: [
    { id: 'carne', name: 'Espetinho de carne bovina', category: 'espetinhos', description: 'Carne bovina macia, temperada e assada na brasa.', price: 10, image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=700&q=75', alt: 'Espetinho de carne dourado na brasa' },
    { id: 'frango', name: 'Espetinho de frango', category: 'espetinhos', description: 'Cubos suculentos de frango com tempero da casa.', price: 9, image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=700&q=75', alt: 'Frango grelhado e dourado' },
    { id: 'coracao', name: 'Espetinho de coração', category: 'espetinhos', description: 'Coração de frango grelhado, clássico da churrasqueira.', price: 10, image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=700&q=75', alt: 'Espetinhos assados sobre carvão' },
    { id: 'linguica', name: 'Espetinho de linguiça', category: 'espetinhos', description: 'Linguiça bem douradinha e cheia de sabor.', price: 9, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=75', alt: 'Linguiça grelhada servida com acompanhamentos' },
    { id: 'queijo', name: 'Espetinho de queijo coalho', category: 'espetinhos', description: 'Queijo coalho tostado por fora e macio por dentro.', price: 10, image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=700&q=75', alt: 'Queijo grelhado com marcas da brasa' },
    { id: 'bacon', name: 'Espetinho de carne com bacon', category: 'espetinhos', description: 'Carne bovina envolvida em bacon crocante.', price: 12, image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=700&q=75', alt: 'Carne assada na churrasqueira' },
    { id: 'medalhao', name: 'Espetinho de medalhão', category: 'espetinhos', description: 'Medalhões grelhados, suculentos e bem temperados.', price: 13, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=75', alt: 'Medalhões de carne na brasa' },
    { id: 'misto', name: 'Espetinho misto', category: 'espetinhos', description: 'Uma combinação saborosa para variar o churrasco.', price: 12, image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=700&q=75', alt: 'Seleção de carnes grelhadas' },
    { id: 'farofa', name: 'Farofa', category: 'acompanhamentos', description: 'Acompanhamento crocante para completar seu pedido.', price: 3, image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=75', alt: 'Prato de acompanhamento servido à mesa' },
    { id: 'vinagrete', name: 'Vinagrete', category: 'acompanhamentos', description: 'Tomate e cebola frescos, temperados na medida.', price: 3, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=75', alt: 'Salada fresca de vegetais' },
    { id: 'arroz', name: 'Arroz', category: 'acompanhamentos', description: 'Arroz soltinho para acompanhar os espetinhos.', price: 5, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=75', alt: 'Arroz cozido servido como acompanhamento' },
    { id: 'macaxeira', name: 'Macaxeira', category: 'acompanhamentos', description: 'Macaxeira cozida, macia e saborosa.', price: 5, image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=700&q=75', alt: 'Porção de macaxeira como acompanhamento' },
    { id: 'baiao', name: 'Baião de dois', category: 'acompanhamentos', description: 'Combinação regional de arroz e feijão.', price: 7, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=75', alt: 'Prato regional de arroz e feijão' },
    { id: 'salada', name: 'Salada da casa', category: 'acompanhamentos', description: 'Salada fresca para acompanhar seu prato.', price: 5, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=75', alt: 'Salada fresca de vegetais' },
    { id: 'batata-frita', name: 'Batata frita', category: 'acompanhamentos', description: 'Porção dourada e crocante.', price: 7, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=75', alt: 'Porção de batatas fritas' },
    { id: 'feijao-tropeiro', name: 'Feijão tropeiro', category: 'acompanhamentos', description: 'Feijão temperado com farinha e acompanhamentos.', price: 8, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=75', alt: 'Prato regional de feijão' },
    { id: 'molho-da-casa', name: 'Molho da casa', category: 'acompanhamentos', description: 'Molho especial para acompanhar o churrasquinho.', price: 2, image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=700&q=75', alt: 'Molho servido em uma tigela' },
    { id: 'pao-de-alho', name: 'Pão de alho', category: 'acompanhamentos', description: 'Pão temperado e tostado na brasa.', price: 5, image: 'https://images.unsplash.com/photo-1619531040576-f9416740661d?auto=format&fit=crop&w=700&q=75', alt: 'Pão assado e tostado' },
    { id: 'refrigerante', name: 'Refrigerante', category: 'bebidas', description: 'Escolha o sabor e o tamanho da sua bebida.', priceFrom: 6, beverageType: 'soda', image: 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=700&q=75', alt: 'Refrigerantes gelados' },
    { id: 'agua', name: 'Água mineral', category: 'bebidas', description: 'Água mineral para se refrescar.', price: 3, image: 'https://images.unsplash.com/photo-1536935338788846bb9981813?auto=format&fit=crop&w=700&q=75', alt: 'Garrafa de água mineral' },
    { id: 'suco', name: 'Suco', category: 'bebidas', description: 'Escolha o sabor do seu suco.', priceFrom: 6, beverageType: 'juice', image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=700&q=75', alt: 'Sucos naturais servidos gelados' }
  ]
};
