export const produtos = [

  /* ===============================
     CAFÉ DA MANHÃ
  ================================*/

  {
    id: 1,
    nome: "Cuscuz",
    categoria: "cafe",
    preco: 10,
    imagem: "img/cuscuz.jpg",
    descricao: "Macio, quentinho e perfeito para um café da manhã saboroso.",
    opcoes: [
      {
        titulo: "Acompanhamento",
        tipo: "radio",
        obrigatorio: true,
        itens: [
          { nome: "Ensopado de boi", imagem: "img/ensboi.jpg" },
          { nome: "Ensopado de frango", imagem: "img/ensfrango.jpg" },
          { nome: "Leite", imagem: "img/leite.jpg" },
          { nome: "Ovo frito", imagem: "img/ovo-frito.jpg" },
          { nome: "Ovo cozido", imagem: "img/ovo-cozido.jpg" }
        ]
      }
    ]
  },

  {
    id: 2,
    nome: "Aipim",
    categoria: "cafe",
    preco: 10,
    imagem: "img/aipim.jpg",
    descricao: "Cozido no ponto certo, macio e cheio de sabor caseiro.",
    opcoes: [
      {
        titulo: "Acompanhamento",
        tipo: "radio",
        obrigatorio: true,
        itens: [
          { nome: "Ensopado de boi", imagem: "img/ensboi.jpg" },
          { nome: "Ensopado de frango", imagem: "img/ensfrango.jpg" },
          { nome: "Ovo frito", imagem: "img/ovo-frito.jpg" },
          { nome: "Ovo cozido", imagem: "img/ovo-cozido.jpg" }
        ]
      }
    ]
  },

  {
    id: 3,
    nome: "Banana da Terra",
    categoria: "cafe",
    preco: 10,
    imagem: "img/bananaterra.jpg",
    descricao: "Cozido no ponto certo, macio e cheio de sabor caseiro.",
    opcoes: [
      {
        titulo: "Acompanhamento",
        tipo: "radio",
        obrigatorio: true,
        itens: [
          { nome: "Ensopado de boi", imagem: "img/ensboi.jpg" },
          { nome: "Ensopado de frango", imagem: "img/ensfrango.jpg" },
          { nome: "Ovo frito", imagem: "img/ovo-frito.jpg" },
          { nome: "Ovo cozido", imagem: "img/ovo-cozido.jpg" }
        ]
      }
    ]
  },

  {
    id: 4,
    nome: "Feijoada",
    categoria: "cafe",
    preco: 10,
    imagem: "img/feijoada.jpg",
    descricao: "Feijoada, bem temperada e ideal para começar o dia.",
    opcoes: [
      {
        titulo: "Acompanhamento",
        tipo: "radio",
        obrigatorio: true,
        itens: [
          { nome: "Ensopado de boi", imagem: "img/ensboi.jpg" },
          { nome: "Ensopado de frango", imagem: "img/ensfrango.jpg" },
          { nome: "Ovo frito", imagem: "img/ovo-frito.jpg" }
        ]
      },
      {
        titulo: "Farinha",
        tipo: "radio",
        obrigatorio: false,
        itens: [
          { nome: "Com farinha", imagem: "img/com-farinha.jpg" },
          { nome: "Sem farinha", imagem: "img/sem-nada.jpg" }
        ]
      }
    ]
  },

  {
    id: 5,
    nome: "Ensopado de Boi",
    categoria: "cafe",
    preco: 10,
    imagem: "img/ensboi.jpg",
    descricao: "Carne macia em caldo bem temperado e sabor caseiro.",
    opcoes: [
      {
        titulo: "Acompanhamento",
        tipo: "radio",
        obrigatorio: true,
        itens: [
          { nome: "Ovo frito", imagem: "img/ovo-frito.jpg" },
          { nome: "Ovo cozido", imagem: "img/ovo-cozido.jpg" }
        ]
      },
      {
        titulo: "Farinha",
        tipo: "radio",
        obrigatorio: false,
        itens: [
          { nome: "Com farinha", imagem: "img/com-farinha.jpg" },
          { nome: "Sem farinha", imagem: "img/sem-nada.jpg" }
        ]
      }
    ]
  },

  {
    id: 7,
    nome: "Ensopado de Frango",
    categoria: "cafe",
    preco: 10,
    imagem: "img/ensfrango.jpg",
    descricao: "Frango suculento em um caldo leve e muito saboroso.",
    opcoes: [
      {
        titulo: "Acompanhamento",
        tipo: "radio",
        obrigatorio: true,
        itens: [
          { nome: "Ovo frito", imagem: "img/ovo-frito.jpg" },
          { nome: "Ovo cozido", imagem: "img/ovo-cozido.jpg" }
        ]
      },
      {
        titulo: "Farinha",
        tipo: "radio",
        obrigatorio: false,
        itens: [
          { nome: "Com farinha", imagem: "img/com-farinha.jpg" },
          { nome: "Sem farinha", imagem: "img/sem-nada.jpg" }
        ]
      }
    ]
  },

  {
    id: 6,
    nome: "Pão com Ovos",
    categoria: "cafe",
    preco: 8,
    imagem: "img/paoovo.jpg",
    descricao: "Clássico do café da manhã, simples, quentinho e delicioso.",
    opcoes: []
  },

  /* ===============================
     ALMOÇO
  ================================*/

  {
    id: 20,
    nome: "Bisteca",
    categoria: "almoco",
    preco: 15,
    imagem: "img/bisteca.jpg",
    descricao: "Bisteca bem preparada, suculenta e cheia de sabor.",
    opcoes: opcoesAlmoco()
  },

  {
    id: 21,
    nome: "Filé de Frango Empanado",
    categoria: "almoco",
    preco: 15,
    imagem: "img/frango-empanado.jpg",
    descricao: "Filé crocante por fora e macio por dentro.",
    opcoes: opcoesAlmoco()
  },

  {
    id: 22,
    nome: "Filé de Frango Acebolado",
    categoria: "almoco",
    preco: 15,
    imagem: "img/frango-acebolado.jpg",
    descricao: "Filé suculento com cebola refogada e sabor marcante.",
    opcoes: opcoesAlmoco()
  },

  {
    id: 23,
    nome: "Frango Frito",
    categoria: "almoco",
    preco: 15,
    imagem: "img/frango-frito.jpg",
    descricao: "Frango Frito, crocante e muito saboroso.",
    opcoes: opcoesAlmoco()
  },

  {
    id: 24,
    nome: "Bife de Carne",
    categoria: "almoco",
    preco: 15,
    imagem: "img/bife-carne.jpg",
    descricao: "Bife macio e bem preparado para uma refeição completa.",
    opcoes: opcoesAlmoco()
  },

  {
    id: 25,
    nome: "Bife de Fígado Acebolado",
    categoria: "almoco",
    preco: 15,
    imagem: "img/figado.jpg",
    descricao: "Fígado acebolado, bem temperado e servido no ponto certo.",
    opcoes: opcoesAlmoco()
  },

  {
    id: 26,
    nome: "Bife de Fígado ao Molho",
    categoria: "almoco",
    preco: 15,
    imagem: "img/figado-molho.jpg",
    descricao: "Fígado macio com molho saboroso e bem temperado.",
    opcoes: opcoesAlmoco()
  },

  {
    id: 27,
    nome: "Feijoada",
    categoria: "almoco",
    preco: 15,
    imagem: "img/feijoada.jpg",
    descricao: "Feijoada completa, encorpada e cheia de sabor tradicional.",
    opcoes: opcoesAlmoco()
  },

  {
    id: 28,
    nome: "Ensopado de Boi",
    categoria: "almoco",
    preco: 15,
    imagem: "img/ensboi.jpg",
    descricao: "Carne macia em caldo bem temperado e sabor caseiro.",
    opcoes: opcoesAlmoco()
  },

  {
    id: 29,
    nome: "Ensopado de Frango",
    categoria: "almoco",
    preco: 15,
    imagem: "img/ensfrango.jpg",
    descricao: "Frango suculento em um caldo leve e muito saboroso.",
    opcoes: opcoesAlmoco()
  },

  {
    id: 30,
    nome: "Carne de Sol",
    categoria: "almoco",
    preco: 18,
    imagem: "img/carne-sol.jpg",
    descricao: "Carne de sol bem preparada, macia e com sabor marcante.",
    opcoes: opcoesAlmoco()
  },

  {
    id: 31,
    nome: "Churrasco",
    categoria: "almoco",
    preco: 18,
    imagem: "img/churrasco.png",
    descricao: "Churrasco na brasa com carne de boi, toscana e frango, servido com guarnições à sua escolha.",
    opcoes: opcoesAlmoco()
  },

  {
  id: 40,
  nome: "Comida Baiana",
  categoria: "almoco",
  preco: 18,
  imagem: "img/comida-baiana.jpg",
  descricao: "Prato típico baiano com sabores marcantes e acompanhamentos tradicionais.",
  opcoes: [

    {
      titulo: "Proteína",
      tipo: "radio",
      obrigatorio: true,
      itens: [
        { nome: "Moqueca de Marisco", imagem: "img/moqueca-marisco.jpg" },
        { nome: "Xinxim de Frango", imagem: "img/xinxim-frango.jpg" }
      ]
    },

    {
      titulo: "Guarnições",
      tipo: "checkbox",
      min: 1,
      max: 4,
      itens: [
        { nome: "Feijão fradinho", imagem: "img/feijao-fradinho.jpg" },
        { nome: "Arroz", imagem: "img/arroz.jpg" },
        { nome: "Vatapá", imagem: "img/vatapa.jpg" },
        { nome: "Caruru", imagem: "img/caruru.jpg" }
      ]
    },

    {
      titulo: "Farinha",
      tipo: "radio",
      obrigatorio: false,
      itens: [
        { nome: "Com farinha", imagem: "img/com-farinha.jpg" },
        { nome: "Sem farinha", imagem: "img/sem-nada.jpg" }
      ]
    },

    {
      titulo: "Pimenta",
      tipo: "radio",
      obrigatorio: true,
      itens: [
        { nome: "Com pimenta", imagem: "img/com-pimenta.jpg" },
        { nome: "Sem pimenta", imagem: "img/sem-nada.jpg" }
      ]
    },

    {
      titulo: "Tipo de salada",
      tipo: "radio",
      obrigatorio: true,
      itens: [
        { nome: "Salada vinagrete", imagem: "img/salada-vinagrete.jpg" },
        { nome: "Salada de verduras", imagem: "img/salada-verduras.jpg" },
        { nome: "Não quero salada", imagem: "img/sem-nada.jpg" }
      ]
    },

  ]
},

  /* ===============================
     BEBIDAS
  ================================*/

  {
    id: 100,
    nome: "Café",
    categoria: "bebida",
    preco: 3,
    imagem: "img/cafe.jpg",
    descricao: "Café quentinho para acompanhar sua refeição a qualquer hora.",
    opcoes: [
      {
        titulo: "Tipo de café",
        tipo: "radio",
        obrigatorio: true,
        itens: [
          { nome: "Café puro", imagem: "img/cafe-puro.jpg" },
          { nome: "Café com leite", imagem: "img/cafe-com-leite2.jpg" },
          { nome: "Café com leite em pó", imagem: "img/cafe-com-leite2.jpg" }
        ]
      },

      {
        titulo: "Tamanho",
        tipo: "radio",
        obrigatorio: true,
        itens: [
          { nome: "Copo 50 ml", imagem: "img/copo-50ml.jpg" },
          { nome: "Copo 200ml", imagem: "img/copo-300ml.jpg" },
          { nome: "Copo 300ml", imagem: "img/copo-300ml.jpg" }
        ]
      },

      {
        titulo: "Açúcar",
        tipo: "radio",
        obrigatorio: true,
        itens: [
          { nome: "Com açúcar", imagem: "img/com-acucar.jpg" },
          { nome: "Sem açúcar", imagem: "img/sem-nada.jpg" }
        ]
      }
    ]
  },

  {
    id: 101,
    nome: "Suco",
    categoria: "bebida",
    preco: 6,
    imagem: "img/suco.jpg",
    descricao: "Suco refrescante, saboroso e ideal para o dia a dia.",
    opcoes: [
      {
        titulo: "Tamanho",
        tipo: "radio",
        obrigatorio: true,
        itens: [
          { nome: "Copo 200 ml", imagem: "img/copo-300ml.jpg" },
          { nome: "Copo 300 ml", imagem: "img/copo-300ml.jpg" }
        ]
      },
      {
        titulo: "Sabor",
        tipo: "radio",
        obrigatorio: true,
        itens: [
          { nome: "Cajá", imagem: "img/sucoamarelo.jpg" },
          { nome: "Goiaba", imagem: "img/goiaba.jpg" },
          { nome: "Cupuaçu", imagem: "img/sucobranco.jpg" },
          { nome: "Cajú", imagem: "img/sucobranco.jpg" },
          { nome: "Maracujá", imagem: "img/sucoamarelo.jpg" },
          { nome: "Acerola", imagem: "img/acerola.jpg" },
          { nome: "Umbu", imagem: "img/sucobranco.jpg" }
        ]
      }
    ]
  },

  {
    id: 102,
    nome: "Água",
    categoria: "bebida",
    preco: 3,
    imagem: "img/agua.jpg",
    descricao: "Leve e refrescante para acompanhar sua refeição.",
    opcoes: [
      {
        titulo: "Tipo",
        tipo: "radio",
        obrigatorio: true,
        itens: [
          { nome: "Água com gás", imagem: "img/agua-gas.jpg" },
          { nome: "Água sem gás", imagem: "img/agua.jpg" }
        ]
      }
    ]
  },

  {
    id: 103,
    nome: "Refrigerante",
    categoria: "bebida",
    preco: 6,
    imagem: "img/refri.jpg",
    descricao: "Gelado e refrescante, perfeito para completar o pedido.",
    opcoes: [
      {
        titulo: "Tamanho",
        tipo: "radio",
        obrigatorio: true,
        itens: [
          { nome: "Copo 200 ml", imagem: "img/copo-300ml.jpg" },
          { nome: "Copo 300 ml", imagem: "img/copo-300ml.jpg" },
          { nome: "Lata", imagem: "img/refrigerante-lata.jpg" },
          { nome: "Garrafa 1L", imagem: "img/garrafa-1l.jpg" }
        ]
      },
      {
        titulo: "Sabor",
        tipo: "radio",
        obrigatorio: true,
        itens: [
          { nome: "Coca-Cola", imagem: "img/coca.jpg" },
          { nome: "Coca-Cola Zero", imagem: "img/coca-zero.jpg" },
          { nome: "Pepsi", imagem: "img/pepsi.jpg" },
          { nome: "Pepsi Black", imagem: "img/pepsi-black.jpg" },
          { nome: "Guaraná Antarctica", imagem: "img/guarana.jpg" },
          { nome: "Guaraná Antarctica Zero", imagem: "img/guarana-zero.jpg" }
        ]
      }
    ]
  }

];


/* ===============================
   FUNÇÕES AUXILIARES
================================*/

function opcoesAlmoco() {
  return [
    {
      titulo: "Guarnições",
      tipo: "checkbox",
      min: 1,
      max: 3,
      itens: [
        { nome: "Feijão", imagem: "img/feijao.jpg" },
        { nome: "Arroz", imagem: "img/arroz.jpg" },
        { nome: "Macarrão", imagem: "img/macarrao.jpg" },
        { nome: "Feijão Tropeiro", imagem: "img/feijao-tropeiro.jpg" }
      ]
    },

    {
      titulo: "Tipo de salada",
      tipo: "radio",
      obrigatorio: true,
      itens: [
        { nome: "Salada vinagrete", imagem: "img/salada-vinagrete.jpg" },
        { nome: "Salada de verduras", imagem: "img/salada-verduras.jpg" },
        { nome: "Não quero salada", imagem: "img/sem-nada.jpg" }
      ]
    },

    {
      titulo: "Farinha",
      tipo: "radio",
      obrigatorio: false,
      itens: [
        { nome: "Com farinha", imagem: "img/com-farinha.jpg" },
        { nome: "Sem farinha", imagem: "img/sem-nada.jpg" }
      ]
    },

    {
      titulo: "Pimenta",
      tipo: "radio",
      obrigatorio: true,
      itens: [
        { nome: "Com pimenta", imagem: "img/com-pimenta.jpg" },
        { nome: "Sem pimenta", imagem: "img/sem-nada.jpg" }
      ]
    },

    {
      titulo: "Adicional",
      tipo: "radio",
      obrigatorio: false,
      itens: [
        { nome: "Purê de batata", imagem: "img/pure-batata.jpg" },
        { nome: "Sem adicional", imagem: "img/sem-nada.jpg" }
      ]
    }
  ];
}



export function getTodayISO() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60000);
  return local.toISOString().split("T")[0];
}

export function formatCurrency(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}
