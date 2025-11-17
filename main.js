const { createApp } = Vue;

createApp({
  data() {
    return {
      produtos: [
        { id: 1, nome: 'Teclado', preco: 235.99 },
        { id: 2, nome: 'Headset', preco: 99.99 },
        { id: 3, nome: 'Mouse', preco: 125.90 }
      ],
      carrinho: [],
      contador: 0,
      menuAberto: false
    };
  },
  methods: {
    adicionarCarrinho(p) { this.carrinho.push(p); },
    removerCarrinho(idx) { this.carrinho.splice(idx, 1); }
  },
  computed: {
    total() {
      return this.carrinho.reduce((soma, item) => soma + item.preco, 0);
    }
  }
  
}).mount('#app');
