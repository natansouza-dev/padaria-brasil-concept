/* Padaria Brasil concept: bilingual menu, cake gallery, hours and language toggle.
   One script for every page: each block runs only if its elements exist on the current page.
   Plain JavaScript, no build step. Menu prices come from the bakery's online ordering on Slice (Dec 2026). */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const el = (tag, attrs = {}, text) => {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => { if (v != null) node.setAttribute(k, v); });
    if (text != null) node.textContent = text;
    return node;
  };
  const money = (n) => `$${n.toFixed(2)}`;

  let lang = 'en';
  const t = (obj) => (typeof obj === 'string' ? obj : obj[lang] || obj.en);

  /* ---------- Data ---------- */
  const CLASSICS = [
    { pt: 'Pão de queijo', say: 'pown jee KAY-zhoo', en: { en: 'Cheese bread. Crisp outside, chewy inside, naturally gluten-free tapioca dough.', pt: 'Crocante por fora, puxa-puxa por dentro. Massa de polvilho.' }, price: '3 for $1.25', img: 'img/breakfast.webp', alt: 'Pão de queijo, a fried-egg sandwich on cheese bread, cornmeal cake and orange juice' },
    { pt: 'Coxinha', say: 'koh-SHEEN-yah', en: { en: 'Shredded chicken in a soft dough, shaped like a drumstick, breaded and fried.', pt: 'Frango desfiado na massa, em formato de coxa, empanado e frito.' }, price: '$4.45', img: 'img/coxinha.webp', art: 'stock', alt: 'A golden breaded coxinha on a wooden board' },
    { pt: 'X-Burger', say: 'SHEES-burger', en: { en: 'In Brazil the letter X sounds like “cheese”. So X-Burger is a cheeseburger, and X-Tudo has everything.', pt: 'O X vem de “cheese”. X-Burger é o hambúrguer com queijo; X-Tudo vem com tudo.' }, price: 'from $14.42', img: 'img/x-burger.webp', alt: 'A Brazilian burger topped with shoestring potatoes, corn and lettuce, with fries' },
    { pt: 'Pizza de frango com catupiry', say: 'kah-too-pee-REE', en: { en: 'Brazil’s favorite pizza: shredded chicken and catupiry, a soft, creamy Brazilian cheese.', pt: 'A pizza preferida do Brasil: frango desfiado com catupiry.' }, price: '$19.10', img: 'img/pizza-frango-catupiry.webp', alt: 'A chicken and catupiry pizza coming out of the box' },
    { pt: 'Açaí', say: 'ah-sah-EE', en: { en: 'Frozen açaí berry blended thick, topped with banana, strawberry, granola and peanuts.', pt: 'Açaí batido e cremoso, com banana, morango, granola e amendoim.' }, price: '$17.50', img: 'img/acai.webp', alt: 'An açaí bowl with banana, strawberries, granola and peanuts' },
    { pt: 'Pudim', say: 'poo-JEEN', en: { en: 'Brazilian flan made with condensed milk, under a layer of caramel sauce.', pt: 'Pudim de leite condensado com calda de caramelo.' }, price: '$4.75', img: 'img/pudim.webp', alt: 'A slice of Brazilian flan with caramel sauce' },
  ];

  // name: Portuguese (as said in the shop) · en: English · d: short description · p: price
  const MENU = [
    { id: 'breakfast', label: { en: 'Breakfast', pt: 'Café da manhã' }, items: [
      { name: 'Pão francês', en: 'Brazilian French roll (3)', d: { en: 'Crusty outside, soft inside. The everyday bread of Brazil.', pt: 'O pãozinho de todo dia.' }, p: 1.25 },
      { name: 'Pão de queijo', en: 'Cheese bread (3)', d: { en: 'Small, warm and chewy.', pt: 'Pequenos e quentinhos.' }, p: 1.25 },
      { name: 'Pão de queijo grande', en: 'Large cheese bread', d: { en: 'One big one, good for a sandwich.', pt: 'Um grandão, bom para recheio.' }, p: 3.60 },
      { name: 'Misto quente', en: 'Grilled ham & cheese', d: { en: 'Pressed and toasted.', pt: 'Prensado na chapa.' }, p: 4.20 },
      { name: 'Misto com ovo', en: 'Ham, cheese & egg', d: { en: 'The misto with a fried egg.', pt: 'O misto com ovo.' }, p: 5.99 },
      { name: 'Misto completo', en: 'The full misto', d: { en: 'Our loaded breakfast sandwich.', pt: 'O misto caprichado.' }, p: 7.99 },
      { name: 'Misto quente com mortadela', en: 'Grilled ham, cheese & mortadella', p: null },
      { name: 'Pão com manteiga', en: 'Buttered French roll', p: null },
      { name: 'Omelete de queijo', en: 'Cheese omelet (3 eggs)', p: null },
    ] },
    { id: 'coffee', label: { en: 'Coffee, shakes & smoothies', pt: 'Café, shakes e vitaminas' }, items: [
      { name: 'Café', en: 'Coffee', d: { en: 'Made with coffee imported from Brazil.', pt: 'Café importado do Brasil.' }, p: 2.89 },
      { name: 'Café gelado', en: 'Iced coffee', p: 4.20 },
      { name: 'Chocolate quente', en: 'Hot chocolate', p: 2.89 },
      { name: 'Americano', en: 'Hot americano', p: null },
      { name: 'Cappuccino', en: 'Hot cappuccino', p: null },
      { name: 'Latte', en: 'Hot latte', p: null },
      { name: 'Macchiato', en: 'Hot macchiato', p: null },
      { name: 'Café gelado gourmet', en: 'Gourmet iced coffee', p: null },
      { name: 'Queimadinha', en: 'Hot caramel milk', p: null },
      { name: 'Chá', en: 'Hot tea', p: null },
      { name: 'Shake Bombardeio', en: 'Bombardeio shake (16 oz)', p: null },
      { name: 'Shake de suco tropical', en: 'Tropical juice shake (16 oz)', p: null },
      { name: 'Vitamina', en: 'Smoothie cup', p: null },
      { name: 'Açaí Gone', en: 'Açaí Gone, 200 g or 400 g', p: null },
    ] },
    { id: 'salgados', label: { en: 'Salgados (savory snacks)', pt: 'Salgados' }, note: { en: 'Salgados are Brazilian savory snacks, eaten any time of day.', pt: 'Para qualquer hora do dia.' }, items: [
      { name: 'Coxinha', en: 'Chicken croquette', d: { en: 'Shredded chicken in dough, breaded and fried.', pt: 'Frango desfiado, empanado e frito.' }, p: 4.45 },
      { name: 'Empada de frango', en: 'Chicken pie', d: { en: 'Small pie with a buttery crust.', pt: 'Massa amanteigada.' }, p: 4.78 },
      { name: 'Esfiha de carne', en: 'Beef sfiha', d: { en: 'Open-faced pastry with seasoned beef.', pt: 'Massa aberta com carne temperada.' }, p: 4.79 },
      { name: 'Esfiha de frango', en: 'Chicken sfiha', p: 4.79 },
      { name: 'Esfiha de presunto e queijo', en: 'Ham & cheese sfiha', p: 4.79 },
      { name: 'Risoles de carne', en: 'Beef rissole', d: { en: 'Half-moon turnover, breaded and fried.', pt: 'Meia-lua empanada e frita.' }, p: 4.50 },
      { name: 'Risoles de milho com queijo', en: 'Corn & cheese rissole', p: 4.79 },
      { name: 'Quibe', en: 'Kibbeh', d: { en: 'Bulgur and beef, fried.', pt: 'Trigo e carne, frito.' }, p: 3.78 },
      { name: 'Enroladinho de salsicha', en: 'Pig in a blanket', p: 4.79 },
      { name: 'Espetinho de frango', en: 'Chicken skewer', p: 5.70 },
      { name: 'Pastel de carne', en: 'Beef pastel', d: { en: 'Thin, crispy fried pastry with filling.', pt: 'Massa fina e crocante.' }, p: 5.30 },
      { name: 'Pastel de queijo', en: 'Cheese pastel', p: 5.30 },
      { name: 'Pastel de frango', en: 'Chicken pastel', p: 5.30 },
      { name: 'Calzone de frango', en: 'Chicken calzone', p: 5.80 },
      { name: 'Bolinho de mandioca', en: 'Yuca ball', d: { en: 'Made with cassava.', pt: 'Feito com mandioca.' }, p: 4.95 },
      { name: 'Bolinho de bacalhau', en: 'Cod fritter', p: 2.20 },
      { name: 'Coxinha com catupiry', en: 'Chicken croquette with catupiry', p: null },
      { name: 'Mini coxinha', en: 'Mini chicken croquettes (3)', p: null },
      { name: 'Risoles de camarão', en: 'Shrimp rissole', p: null },
      { name: 'Bolinho de mandioca com carne', en: 'Yuca ball with beef', p: null },
      { name: 'Empadão de frango com requeijão', en: 'Large chicken pie with cream cheese', p: null },
      { name: 'Torta de frango', en: 'Chicken pie', p: null },
      { name: 'Esfirra de salsicha', en: 'Hot dog sfiha', p: null },
      { name: 'Combo de esfihas', en: 'Sfiha combo: 3, 6 or 12', p: null },
      { name: 'Pastel assado', en: 'Baked pastel', p: null },
      { name: 'Mini pastel de queijo', en: 'Mini cheese pastel', p: null },
      { name: 'Mini bauru', en: 'Mini ham & cheese roll', p: null },
    ] },
    { id: 'pizza', label: { en: 'Pizza', pt: 'Pizza' }, items: [
      { name: 'Frango com catupiry', en: 'Chicken & catupiry', d: { en: 'Shredded chicken with Brazil’s creamy cheese. The house favorite.', pt: 'A favorita da casa.' }, p: 19.10 },
      { name: 'Portuguesa', en: 'Portuguese', d: { en: 'A Brazilian classic, traditionally with ham, egg and onion.', pt: 'Clássica brasileira.' }, p: 19.10 },
      { name: 'Calabresa', en: 'Calabresa sausage', d: { en: 'Brazilian smoked sausage, traditionally with onion.', pt: 'Linguiça calabresa.' }, p: 17.85 },
      { name: 'Quatro queijos', en: 'Four cheese', p: 17.85 },
      { name: 'Pizza da casa', en: 'House pizza', d: { en: 'Ask what is on it today.', pt: 'Pergunte o sabor do dia.' }, p: 21.45 },
      { name: 'Frango buffalo', en: 'Buffalo chicken', p: 17.27 },
      { name: 'Pepperoni', en: 'Pepperoni', p: 16.15 },
      { name: 'Havaiana', en: 'Hawaiian', p: 16.15 },
      { name: 'Vegetariana', en: 'Vegetarian', p: 16.15 },
      { name: 'Muçarela', en: 'Cheese', p: 13.80 },
      { name: 'Meio a meio', en: 'Half & half', d: { en: 'Two flavors on one pizza.', pt: 'Dois sabores numa pizza.' }, p: 16.10 },
      { name: 'Monte a sua', en: 'Build your own pizza, small or large', p: null },
      { name: 'Margherita', en: 'Margherita, small or large', p: null },
      { name: 'Frango Alfredo', en: 'Chicken Alfredo, small or large', p: null },
      { name: 'Frango com bacon e ranch', en: 'Chicken bacon ranch, small or large', p: null },
      { name: 'Frango BBQ', en: 'BBQ chicken, small or large', p: null },
      { name: 'Mojo\'s', en: 'Mojo\'s pizza, small or large', p: null },
      { name: 'Calabresa ou pepperoni pequena', en: 'Small calabresa or pepperoni (10 in)', p: null },
      { name: 'Asinhas de frango', en: 'Chicken wings: 6, 8 or 12', p: null },
    ] },
    { id: 'sweet-pizza', label: { en: 'Sweet pizza', pt: 'Pizza doce' }, note: { en: 'Yes, dessert pizza. A Brazilian pizzeria tradition.', pt: 'Tradição de pizzaria brasileira.' }, items: [
      { name: 'Brigadeiro', en: 'Chocolate fudge pizza', d: { en: 'Brazilian chocolate fudge with sprinkles.', pt: 'Com granulado.' }, p: 12.45 },
      { name: 'Banana', en: 'Banana pizza', p: 14.55 },
      { name: 'Romeu e Julieta', en: 'Romeo & Juliet', d: { en: 'Guava paste and cheese, Brazil’s favorite sweet-and-salty pair.', pt: 'Goiabada com queijo.' }, p: 14.65 },
      { name: 'Nutella', en: 'Nutella pizza', p: 16.25 },
    ] },
    { id: 'burgers', label: { en: 'Burgers', pt: 'Lanches' }, note: { en: 'Most burgers come with fries. X sounds like “cheese” in Portuguese.', pt: 'A maioria acompanha batata frita.' }, items: [
      { name: 'Hambúrguer', en: 'Hamburger', p: 13.30 },
      { name: 'X-Salada', en: 'Cheeseburger with salad', d: { en: 'With lettuce and tomato.', pt: 'Com alface e tomate.' }, p: 14.42 },
      { name: 'X-Burger', en: 'Cheeseburger', p: 14.50 },
      { name: 'X-Egg', en: 'Cheeseburger with egg', p: 15.70 },
      { name: 'X-Frango', en: 'Chicken cheeseburger', p: 15.70 },
      { name: 'X-Bacon', en: 'Bacon cheeseburger', p: 16.20 },
      { name: 'X-Tudo', en: 'The “everything” burger', d: { en: 'Tudo means everything. It comes with a bit of all of it.', pt: 'Vem com tudo.' }, p: 18.50 },
      { name: 'X-Catupiry', en: 'Catupiry cheeseburger', p: 19.70 },
      { name: 'X-BBQ', en: 'BBQ cheeseburger', p: 19.80 },
      { name: 'X-Fominha', en: 'The “very hungry” burger', d: { en: 'Fominha means “a little hungry one”. It is our biggest.', pt: 'O maior da casa.' }, p: 21.40 },
      { name: 'Batata frita', en: 'French fries', p: 9.30 },
      { name: 'Club sandwich', en: 'Club sandwich', p: null },
      { name: 'Club de frango', en: 'Chicken club sandwich', p: null },
      { name: 'Sanduíche de atum', en: 'Tuna sandwich', p: null },
      { name: 'Club de atum', en: 'Tuna club sandwich', p: null },
      { name: 'Combo 1', en: 'X-Tudo with a free can of Coke', p: null },
    ] },
    { id: 'sweets', label: { en: 'Sweets & açaí', pt: 'Doces e açaí' }, items: [
      { name: 'Açaí na tigela', en: 'Açaí bowl', d: { en: 'Thick açaí with fruit and granola.', pt: 'Com frutas e granola.' }, p: 17.50 },
      { name: 'Pudim', en: 'Brazilian flan', p: 4.75 },
      { name: 'Brigadeiro', en: 'Chocolate truffle', d: { en: 'Condensed milk and chocolate, rolled in sprinkles.', pt: 'O docinho de toda festa.' }, p: 3.46 },
      { name: 'Beijinho', en: 'Coconut kiss', d: { en: 'Condensed milk and coconut truffle.', pt: 'Docinho de coco.' }, p: 3.46 },
      { name: 'Mousse de maracujá', en: 'Passion fruit mousse', p: 4.79 },
      { name: 'Curau', en: 'Sweet corn pudding', p: 4.56 },
      { name: 'Arroz doce', en: 'Rice pudding', p: 4.50 },
      { name: 'Churros', en: 'Churro (each)', p: 0.90 },
      { name: 'Quindim', en: 'Egg yolk and coconut custard', p: null },
      { name: 'Cajuzinho', en: 'Peanut and chocolate truffle', p: null },
      { name: 'Olho de sogra', en: 'Prune and coconut sweet', p: null },
      { name: 'Moranguinho', en: 'Strawberry truffle', p: null },
      { name: 'Bolo de pote', en: 'Cake in a cup: brigadeiro, Nutella, prestígio, passion fruit or strawberry', p: null },
      { name: 'Bolo três leites', en: 'Tres leches cake (slice)', p: null },
      { name: 'Tiramisù', en: 'Tiramisu (slice)', p: null },
      { name: 'Pudim inteiro', en: 'Whole flan', p: null },
      { name: 'Canjica', en: 'Sweet hominy pudding', p: null },
      { name: 'Pamonha', en: 'Brazilian corn tamale with cheese, sweet or savory', p: null },
      { name: 'Cone cravejado', en: 'Chocolate cone', p: null },
    ] },
    { id: 'bakery', label: { en: 'Cakes & breads to take home', pt: 'Bolos e pães para levar' }, note: { en: 'Whole cakes, sweet breads and roscas from our own oven.', pt: 'Bolos inteiros, pães doces e roscas do nosso forno.' }, items: [
      { name: 'Bolo de cenoura', en: 'Carrot cake', p: null },
      { name: 'Bolo de laranja', en: 'Orange cake (whole)', p: null },
      { name: 'Bolo mesclado', en: 'Marble cake (whole)', p: null },
      { name: 'Bolo de banana', en: 'Banana cake', p: null },
      { name: 'Bolo de coco', en: 'Coconut cake', p: null },
      { name: 'Bolo de churros', en: 'Churros cake (whole)', p: null },
      { name: 'Bolo formigueiro', en: 'Chocolate sprinkle cake (whole)', p: null },
      { name: 'Bolo de canela e nozes', en: 'Cinnamon walnut cake', p: null },
      { name: 'Pão sovado', en: 'Brazilian sweet bread', p: null },
      { name: 'Pão Romeu e Julieta', en: 'Guava and cheese bread', p: null },
      { name: 'Pão caracol com creme', en: 'Custard swirl rolls (6)', p: null },
      { name: 'Pão com creme', en: 'Custard rolls (6)', p: null },
      { name: 'Pão de cachorro-quente', en: 'Hot dog buns (6)', p: null },
      { name: 'Rosca rainha', en: 'Queen sweet bread ring', p: null },
      { name: 'Rosca caseira', en: 'Homemade sweet bread ring', p: null },
      { name: 'Rosca de açúcar', en: 'Sugar bread ring', p: null },
      { name: 'Rosca trançada', en: 'Braided bread with custard, or coconut and custard', p: null },
      { name: 'Rosca gourmet', en: 'Gourmet ring: coconut and custard, or guava', p: null },
      { name: 'Rosca de queijo', en: 'Cheese rings (bag)', p: null },
      { name: 'Rosca de amoníaco', en: 'Brazilian crunchy rings (bag)', p: null },
      { name: 'Biscoito de polvilho grande', en: 'Large tapioca biscuit', p: null },
      { name: 'Biscoito papa-ovo', en: 'Papa-ovo biscuits', p: null },
      { name: 'Tareco', en: 'Tareco cookies (box of 5)', p: null },
      { name: 'Biscoitos amanteigados', en: 'Butter cookies, plain or with chocolate (box)', p: null },
      { name: 'Biscoito quebra-quebra', en: 'Quebra-quebra cookies (box)', p: null },
      { name: 'Casadinho de doce de leite', en: 'Doce de leite sandwich cookies (box)', p: null },
    ] },
    { id: 'drinks', label: { en: 'Juices & drinks', pt: 'Sucos e bebidas' }, items: [
      { name: 'Caldo de cana', en: 'Fresh sugar cane juice', d: { en: 'Pressed sugar cane, a Brazilian street favorite.', pt: 'Garapa.' }, p: 9.40 },
      { name: 'Suco de laranja', en: 'Fresh-squeezed orange juice', p: 9.20 },
      { name: 'Suco de maracujá', en: 'Passion fruit juice', p: 2.76 },
      { name: 'Suco de caju', en: 'Cashew fruit juice', p: 2.76 },
      { name: 'Limonada', en: 'Lemonade', p: 2.76 },
      { name: 'Guaraná', en: 'Brazilian guaraná soda', p: 3.20 },
      { name: 'Água de coco', en: 'Coconut water', p: 3.25 },
      { name: 'Toddynho', en: 'Brazilian chocolate milk (200 ml)', p: 3.25 },
      { name: 'Refrigerante', en: 'Soda', p: 2.65 },
    ] },
  ];

  const CAKE_FILTERS = [
    { id: 'all', en: 'All', pt: 'Todos' },
    { id: 'wedding', en: 'Weddings', pt: 'Casamentos' },
    { id: 'birthday', en: 'Birthdays', pt: 'Aniversários' },
    { id: 'kids', en: 'Kids & baby', pt: 'Infantil e chá de bebê' },
    { id: 'fresh', en: 'Fruit & flowers', pt: 'Frutas e flores' },
    { id: 'more', en: 'Savory & seasonal', pt: 'Salgado e datas' },
  ];

  const CAKES = [
    ['cake-wedding-roses', 'wedding', 'Two-tier white wedding cake with a cascade of roses', 900, 1200],
    ['cake-tiered-white-roses', 'wedding', 'Three-tier textured white cake with pink and white roses', 900, 900],
    ['cake-square-wedding', 'wedding', 'Square two-tier wedding cake with white and red roses', 900, 675],
    ['cake-wedding-white', 'wedding', 'Three-tier white wedding cake with piped lace and white roses', 900, 900],
    ['cake-blue-bow', 'wedding', 'Three-tier white cake with royal blue ribbons and a large bow', 749, 960],
    ['cake-peach-gold', 'birthday', 'Two-tier peach cake with gold leaf and roses', 900, 900],
    ['cake-blue-gold', 'birthday', 'Royal blue cake with gold drip and blue rosettes', 900, 900],
    ['cake-chocolate', 'birthday', 'White cake topped with chocolates, macarons and candles', 600, 600],
    ['cake-black-white', 'birthday', 'Black and white brushstroke birthday cake', 900, 1200],
    ['cake-gold-pink', 'birthday', 'Pink and gold striped cake', 900, 900],
    ['cake-butterflies', 'birthday', 'White and lime cake with pink rosettes and butterflies', 900, 900],
    ['cake-pink-drip', 'birthday', 'Pink ombré drip cake with strawberries and meringues', 900, 1200],
    ['cake-rainbow', 'birthday', 'Rainbow rosette cake for a 50th celebration', 900, 900],
    ['cake-fifty', 'birthday', 'Black and white two-tier cake for a 50th birthday', 751, 960],
    ['cake-dance', 'birthday', 'Pink and black checkered cake with a dancing couple', 900, 900],
    ['cake-number', 'birthday', 'Number-shaped cake with colorful piped flowers', 900, 675],
    ['cake-dress', 'birthday', 'White cake with a lilac piped ball gown and a satin bow', 900, 675],
    ['cake-popcorn', 'kids', 'Movie night popcorn cake with lollipops and an “admit one” ticket', 900, 675],
    ['cake-unicorn', 'kids', 'Unicorn cake with a gold horn and pastel rosettes', 900, 900],
    ['cake-teapot', 'kids', 'Teapot-shaped cake with red hearts', 900, 947],
    ['cake-baby-shower', 'kids', 'Three-tier baby shower cake with balloons and a baby figure', 739, 960],
    ['cake-baby-pink', 'kids', 'Two-tier pink baby cake with a large bow', 900, 909],
    ['cake-naked-berries', 'fresh', 'Naked cake topped with berries and kiwi', 900, 900],
    ['cake-sunflowers', 'fresh', 'Two-tier naked cake with sunflowers', 900, 900],
    ['cake-strawberry-tiers', 'fresh', 'Two-tier white cake ringed with strawberries', 900, 1200],
    ['cake-strawberry-drip', 'fresh', 'White cake with red drip and fresh strawberries', 900, 900],
    ['cake-flowers', 'fresh', 'Marbled pink cake with a sugar geode and fresh flowers', 900, 900],
    ['torta-salgada', 'more', 'Torta salgada, a Brazilian savory cake covered in shoestring potatoes', 912, 684],
    ['cake-christmas', 'more', 'Christmas cake with green ribbons, gold ornaments and candles', 900, 675],
  ];

  const FILLINGS = [
    { en: 'Pineapple with Brazilian caramel', pt: 'Abacaxi com doce de leite' },
    { en: 'Coconut with condensed milk', pt: 'Coco com leite condensado' },
    { en: 'Plum with Brazilian caramel', pt: 'Ameixa com doce de leite' },
    { en: 'Chocolate', pt: 'Chocolate' },
    { en: 'Strawberry with condensed milk', pt: 'Morango com leite condensado' },
    { en: 'Passion fruit mousse', pt: 'Mousse de maracujá' },
  ];

  // Day index follows Date#getDay (0 = Sunday). Source: padariabrasil.com/contact.
  const HOURS = [
    { en: 'Sunday', pt: 'Domingo', open: 5, close: 23 },
    { en: 'Monday', pt: 'Segunda', open: 5, close: 22 },
    { en: 'Tuesday', pt: 'Terça', open: 5, close: 22 },
    { en: 'Wednesday', pt: 'Quarta', open: 5, close: 22 },
    { en: 'Thursday', pt: 'Quinta', open: 5, close: 22 },
    { en: 'Friday', pt: 'Sexta', open: 5, close: 23 },
    { en: 'Saturday', pt: 'Sábado', open: 5, close: 23 },
  ];

  /* ---------- Classics ---------- */
  function renderClassics() {
    const box = $('[data-classics]');
    if (!box) return;
    box.replaceChildren();
    CLASSICS.forEach((c) => {
      const card = el('article', { class: `classic${c.img ? '' : ' classic--noimg'}` });
      if (c.img) card.append(el('img', { src: c.img, alt: c.alt, loading: 'lazy', width: '600', height: '600' }));
      // Optional badge for images that are not the bakery's own: art: true (drawn placeholder) or art: 'stock' (stock photo).
      const ART = { true: { en: 'illustration', pt: 'ilustração' }, stock: { en: 'stock photo', pt: 'foto ilustrativa' } };
      if (c.art) card.append(el('span', { class: 'classic__art' }, ART[c.art][lang === 'pt' ? 'pt' : 'en']));
      const body = el('div', { class: 'classic__body' });
      const say = el('p', { class: 'classic__say' });
      say.append(el('span', {}, lang === 'pt' ? 'fala-se' : 'say it'), document.createTextNode(` ${c.say}`));
      body.append(el('h3', {}, c.pt), say, el('p', {}, t(c.en)));
      card.append(body, el('span', { class: 'tag' }, lang === 'pt' ? c.price.replace('3 for', '3 por').replace('from', 'a partir de') : c.price));
      box.append(card);
    });
  }

  /* ---------- Menu ---------- */
  const tabs = $('[data-tabs]');
  const list = $('[data-menu]');
  const search = $('[data-search]');
  const empty = $('[data-empty]');
  let activeCat = 'breakfast';

  function renderTabs() {
    if (!tabs) return;
    tabs.replaceChildren();
    MENU.forEach((cat) => {
      const b = el('button', { type: 'button', role: 'tab', 'aria-selected': String(cat.id === activeCat), 'data-cat': cat.id }, t(cat.label));
      tabs.append(b);
    });
  }

  function itemRow(item) {
    const li = el('li', { class: 'item' });
    const names = el('div', { class: 'item__names' });
    names.append(el('h4', {}, item.name));
    if (item.en && item.en !== item.name) names.append(el('p', { class: 'item__en' }, item.en));
    if (item.d) names.append(el('p', { class: 'item__d' }, t(item.d)));
    // Items without an online price show "in store" instead of a made-up number.
    const price = item.p == null
      ? el('span', { class: 'tag tag--store' }, lang === 'pt' ? 'na loja' : 'in store')
      : el('span', { class: 'tag' }, money(item.p));
    li.append(names, el('span', { class: 'item__dots', 'aria-hidden': 'true' }), price);
    return li;
  }

  function renderMenu() {
    if (!list) return;
    const q = search.value.trim().toLowerCase();
    const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const nq = norm(q);
    list.replaceChildren();
    let shown = 0;
    MENU.forEach((cat) => {
      if (!q && cat.id !== activeCat) return;
      const items = cat.items.filter((i) => !q || norm(`${i.name} ${i.en} ${i.d ? i.d.en : ''}`).includes(nq));
      if (!items.length) return;
      const group = el('section', { class: 'group', 'aria-label': t(cat.label) });
      if (q) group.append(el('h3', { class: 'group__title' }, t(cat.label)));
      if (cat.note && !q) group.append(el('p', { class: 'group__note' }, t(cat.note)));
      const ul = el('ul', { class: 'items' });
      items.forEach((i) => ul.append(itemRow(i)));
      group.append(ul);
      list.append(group);
      shown += items.length;
    });
    empty.hidden = shown > 0;
    tabs.classList.toggle('is-muted', Boolean(q));
  }

  if (tabs && list && search) {
    tabs.addEventListener('click', (e) => {
      const b = e.target.closest('[data-cat]');
      if (!b) return;
      activeCat = b.dataset.cat;
      search.value = '';
      tabs.querySelectorAll('[data-cat]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
      renderMenu();
    });
    search.addEventListener('input', renderMenu);
  }

  /* ---------- Cakes ---------- */
  const filters = $('[data-cake-filters]');
  const grid = $('[data-cakes]');
  let activeFilter = 'all';

  function renderFilters() {
    if (!filters) return;
    filters.replaceChildren();
    CAKE_FILTERS.forEach((f) => {
      filters.append(el('button', { type: 'button', 'aria-pressed': String(f.id === activeFilter), 'data-filter': f.id }, t(f)));
    });
  }
  function renderCakes() {
    if (!grid) return;
    grid.replaceChildren();
    const visible = CAKES.filter(([, cat]) => activeFilter === 'all' || cat === activeFilter);
    // Fewer columns when a filter returns few cakes, so the gallery stays centered.
    // 5-6 cakes use 3 columns so rows stay full and balanced.
    const count = visible.length;
    const cols = count <= 4 ? Math.max(1, count) : count <= 6 ? 3 : 4;
    grid.style.setProperty('--n', String(cols));
    visible.forEach(([file, , alt, w, h]) => {
      const b = el('button', { type: 'button', class: 'cake', 'data-full': `img/${file}.webp`, 'data-alt': alt, 'aria-label': `View larger: ${alt}` });
      b.append(el('img', { src: `img/${file}.webp`, alt, loading: 'lazy', width: String(w), height: String(h) }));
      grid.append(b);
    });
  }
  if (filters && grid) {
    filters.addEventListener('click', (e) => {
      const b = e.target.closest('[data-filter]');
      if (!b) return;
      activeFilter = b.dataset.filter;
      filters.querySelectorAll('[data-filter]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      renderCakes();
    });
  }

  const lightbox = $('[data-lightbox]');
  const lbImg = $('[data-lightbox-img]');
  const lbCap = $('[data-lightbox-caption]');
  if (grid && lightbox) {
    grid.addEventListener('click', (e) => {
      const b = e.target.closest('.cake');
      if (!b || typeof lightbox.showModal !== 'function') return;
      lbImg.src = b.dataset.full;
      lbImg.alt = b.dataset.alt;
      lbCap.textContent = b.dataset.alt;
      lightbox.showModal();
    });
    $('[data-close]').addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
  }

  function renderFillings() {
    const ul = $('[data-fillings]');
    if (!ul) return;
    ul.replaceChildren();
    FILLINGS.forEach((f) => {
      const li = el('li');
      li.append(el('b', {}, lang === 'pt' ? f.pt : f.en), el('span', {}, lang === 'pt' ? f.en : f.pt));
      ul.append(li);
    });
  }

  /* ---------- Hours (Framingham time) ---------- */
  function nowInFramingham() {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false,
    }).formatToParts(new Date()).map((p) => [p.type, p.value]));
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday);
    return { day, mins: (Number(parts.hour) % 24) * 60 + Number(parts.minute) };
  }
  const fmt = (h) => (lang === 'pt' ? `${h}h` : `${h > 12 ? h - 12 : h} ${h >= 12 ? 'PM' : 'AM'}`);

  function renderHours() {
    const { day, mins } = nowInFramingham();
    const tbody = $('[data-hours] tbody');
    if (tbody) {
      tbody.replaceChildren();
      [1, 2, 3, 4, 5, 6, 0].forEach((i) => {
        const h = HOURS[i];
        const tr = el('tr', { class: i === day ? 'is-today' : null });
        tr.append(el('th', { scope: 'row' }, t(h)), el('td', {}, `${fmt(h.open)} – ${fmt(h.close)}`));
        tbody.append(tr);
      });
    }
    const today = HOURS[day];
    const open = mins >= today.open * 60 && mins < today.close * 60;
    const msg = open
      ? (lang === 'pt' ? `Aberto agora · até ${fmt(today.close)}` : `Open now · until ${fmt(today.close)}`)
      : (lang === 'pt' ? `Fechado agora · abre às ${fmt(5)}` : `Closed now · opens at ${fmt(5)}`);
    const status = $('[data-hours-status]');
    if (status) {
      status.textContent = msg;
      status.classList.toggle('is-open', open);
    }
    // The tail after the dot is hidden on small phones so the strip stays on one line.
    const [head, tail] = open
      ? (lang === 'pt' ? [`Aberto agora até ${fmt(today.close)}`, 'pão quentinho desde as 5h'] : [`Open now until ${fmt(today.close)}`, 'fresh bread from 5 AM'])
      : (lang === 'pt' ? ['Fechado agora', 'abrimos às 5h'] : ['Closed now', 'we open at 5 AM']);
    const statusText = $('[data-status-text]');
    statusText.replaceChildren(document.createTextNode(head), el('span', { class: 'strip__tail' }, ` · ${tail}`));
    $('[data-status]').classList.toggle('is-open', open);
  }

  /* ---------- Mobile menu ---------- */
  const navToggle = $('[data-nav-toggle]');
  const nav = $('.nav');
  function setNav(openNav) {
    // Panel fills exactly the visible space under the header, wherever the page is scrolled.
    if (openNav) nav.style.setProperty('--nav-bottom', `${Math.round(nav.getBoundingClientRect().bottom)}px`);
    nav.classList.toggle('is-open', openNav);
    navToggle.setAttribute('aria-expanded', String(openNav));
    document.documentElement.classList.toggle('nav-locked', openNav);
  }
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => setNav(!nav.classList.contains('is-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('.nav__links a')) setNav(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setNav(false); navToggle.focus(); } });
    window.matchMedia('(min-width: 1001px)').addEventListener('change', (m) => { if (m.matches) setNav(false); });
  }

  /* ---------- Language ---------- */
  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.querySelectorAll('[data-pt]').forEach((node) => {
      if (!('en' in node.dataset)) node.dataset.en = node.textContent;
      node.textContent = lang === 'pt' ? node.dataset.pt : node.dataset.en;
    });
    if (search) {
      if (!search.dataset.placeholderEn) search.dataset.placeholderEn = search.placeholder;
      search.placeholder = lang === 'pt' ? search.dataset.placeholderPt : search.dataset.placeholderEn;
    }
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    try { localStorage.setItem('pb-lang', lang); } catch (_) { /* private mode */ }
    renderClassics(); renderTabs(); renderMenu(); renderFilters(); renderCakes(); renderFillings(); renderHours();
  }
  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang)));

  let saved = 'en';
  try { saved = localStorage.getItem('pb-lang') || ((navigator.language || '').startsWith('pt') ? 'pt' : 'en'); } catch (_) { /* ignore */ }
  applyLang(saved);
  setInterval(renderHours, 60000);

  const year = $('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
