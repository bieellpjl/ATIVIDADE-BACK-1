const { criarCarrinho } = require('./carrinho');

let carrinho;

beforeEach(() => {
  carrinho = criarCarrinho();
});

describe('Grupo 1: Setup e Estado Inicial', () => {
  test('deve criar um carrinho e ele deve estar vazio', () => {
    expect(carrinho).toBeDefined();
    expect(carrinho.getItens()).toHaveLength(0);
  });
});

describe('Grupo 2: Testando adicionarItem', () => {
  test('deve adicionar um item novo ao carrinho', () => {
    const item = { id: 1, nome: 'Produto A', preco: 10, qtd: 1 };
    carrinho.adicionarItem(item);
    expect(carrinho.getItens()).toHaveLength(1);
    expect(carrinho.getItens()).toContainEqual(item);
  });

  test('deve agrupar itens com o mesmo ID (somar qtd)', () => {
    carrinho.adicionarItem({ id: 1, nome: 'Produto A', preco: 10, qtd: 1 });
    carrinho.adicionarItem({ id: 1, nome: 'Produto A', preco: 10, qtd: 2 });
    expect(carrinho.getItens()).toHaveLength(1);
    expect(carrinho.getItens()[0]).toHaveProperty('qtd', 3);
  });

  test('deve lançar um erro ao adicionar item com preço zero', () => {
    expect(() => {
      carrinho.adicionarItem({ id: 2, nome: 'Produto B', preco: 0, qtd: 1 });
    }).toThrow('Item inválido');
  });

  test('deve lançar um erro ao adicionar item com quantidade zero', () => {
    expect(() => {
      carrinho.adicionarItem({ id: 3, nome: 'Produto C', preco: 10, qtd: 0 });
    }).toThrow('Item inválido');
  });
});

describe('Grupo 3: Testando removerItem', () => {
  test('deve remover um item existente', () => {
    const item1 = { id: 1, nome: 'Produto A', preco: 10, qtd: 1 };
    const item2 = { id: 2, nome: 'Produto B', preco: 20, qtd: 1 };
    carrinho.adicionarItem(item1);
    carrinho.adicionarItem(item2);
    carrinho.removerItem(1);
    expect(carrinho.getItens()).toHaveLength(1);
    expect(carrinho.getItens()).not.toContainEqual(item1);
  });

  test('não deve fazer nada se o ID não existir', () => {
    const item = { id: 1, nome: 'Produto A', preco: 10, qtd: 1 };
    carrinho.adicionarItem(item);
    carrinho.removerItem(99);
    expect(carrinho.getItens()).toHaveLength(1);
  });
});

describe('Grupo 4: Testando calcularTotal', () => {
  test('deve calcular o total de múltiplos itens', () => {
    carrinho.adicionarItem({ id: 1, nome: 'Produto A', preco: 10, qtd: 2 });
    carrinho.adicionarItem({ id: 2, nome: 'Produto B', preco: 50, qtd: 1 });
    expect(carrinho.calcularTotal()).toBe(70);
  });

  test('deve retornar 0 se o carrinho estiver vazio', () => {
    expect(carrinho.calcularTotal()).toBe(0);
  });
});

describe('Grupo 5: Testando aplicarDesconto', () => {
  beforeEach(() => {
    carrinho.adicionarItem({ id: 1, nome: 'Produto A', preco: 10, qtd: 2 });
    carrinho.adicionarItem({ id: 2, nome: 'Produto B', preco: 50, qtd: 1 });
  });

  test('deve aplicar um desconto simples (10%)', () => {
    expect(carrinho.aplicarDesconto(10)).toBe(63);
  });

  test('deve lidar com descontos de ponto flutuante (15%)', () => {
    expect(carrinho.aplicarDesconto(15)).toBeCloseTo(59.5);
  });

  test('deve lançar erro se o percentual for maior que 100', () => {
    expect(() => {
      carrinho.aplicarDesconto(150);
    }).toThrow('Percentual inválido');
  });

  test('deve lançar erro se o percentual for negativo', () => {
    expect(() => {
      carrinho.aplicarDesconto(-10);
    }).toThrow('Percentual inválido');
  });
});

describe('Grupo 6: Testando limpar', () => {
  test('deve limpar todos os itens do carrinho', () => {
    carrinho.adicionarItem({ id: 1, nome: 'Produto A', preco: 10, qtd: 1 });
    carrinho.adicionarItem({ id: 2, nome: 'Produto B', preco: 20, qtd: 1 });
    carrinho.limparCarrinho();
    expect(carrinho.getItens()).toHaveLength(0);
    expect(carrinho.calcularTotal()).toBe(0);
  });
});