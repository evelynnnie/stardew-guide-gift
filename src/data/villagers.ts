import { type Villager } from "../types/villager"

export const villagers: Villager[] = [
    {
        id: 1,
        name: "Haley",
        birthday: '14 da Primavera',
        lovedGifts: ['Coco', 'Salada de Frutas', 'Bolo Rosa', 'Girassol', 'Amores Universais (exceto Fragmento Prismático)'],
        likedGifts: ['Narciso', 'Gostos Universais (exceto Vegetais)'],
        neutralGifts: ['Neutros Universais (exceto Xarope Místico)'],
        unlikedGifts: ['Cantarelo', 'Cogumelo Comum', 'Cogumelo de Magma', 'Dente-de-leão', 'Avelã', 'Azevinho', 'Alho-poró', 'Morel', 'Cogumelo Roxo', 'Quartzo', 'Inhame da Neve', 'Raiz de Inverno', 'Gengibre', 'Xarope Místico', 'Ovos', 'Leite', 'Desgostos Universais (exceto Argila e Peixes)', 'Frutas (exceto Coco)', 'Vegetais (exceto Folhas de Chá, Lúpulo e Trigo)'],
        hatedGifts: ['Argila', 'Fragmento Prismático', 'Raiz-forte', 'Ódios Universais', 'Peixes'],
        image: '/avatars/Haley.png'
    },
    {
        id: 2,
        name: 'Harvey',
        birthday: '14 do Inverno',
        lovedGifts: ['Café', 'Óleo de trufas', 'Picles', 'Superprato', 'Vinho', 'Amores Universais'],
        likedGifts: ['Alho-poró', 'Avelã', 'Azevinho', 'Cantarelo', 'Cebolinha', 'Cogumelo Comum', 'Cogumelo de Magma', 'Cogumelo Roxo', 'Dente-de-leão', 'Gengibre', 'Leite de Cabra', 'Leite Grande de Cabra', 'Morel', 'Narciso', 'Ovo de Pata', 'Pena de Pato', 'Quartzo', 'Raiz de Inverno', 'Raiz-forte'],
        neutralGifts: ['Leite', 'Leite Grande', 'Ovos (exceto Ovo de Pata e Ovo Nulo)', 'Neutros Universais (exceto Concha arco-íris, Concha de náutilo, Coral, Pão e Pena de Pato)'],
        unlikedGifts: ['Batata-palha', 'Biscoitos', 'Bolo de Chocolate', 'Bolo Rosa', 'Cogumelo Frito', 'Inhames com Cobertura', 'Molho de Oxicoco', 'Panquecas', 'Pão', 'Pizza', 'Pudim de Arroz', 'Queijo', 'Queijo de Cabra', 'Sorvete', 'Torta de Mirtilo', 'Torta de Ruibarbo', 'Desgostos Universais (exceto Cebolinha)'],
        hatedGifts: ['Amora-silvestre', 'Café de Jardim', 'Concha Arco-Íris', 'Concha de Náutilo', 'Coral', 'Ódios Universais'],
        image: '/avatars/Harvey.png'
    }
]