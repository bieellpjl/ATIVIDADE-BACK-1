
function criarCarrinho(){

    let itens = []

    return{

        getItens: () => itens,
        
        adicionarItem: (item) => {
            if(!item || item.preco <= 0 || item.qtd <= 0){
                throw new Error("Item inválido")
            }
            const itemExistente = itens.find(i => i.id === item.id)
            if(itemExistente){
                itemExistente.qtd += item.qtd
            } else {
                itens.push({...item})
            }  
        },
        
        removerItem: (id) => {
            itens = itens.filter(i => i.id !== id)
        },
       
        calcularTotal: () => {
            return itens.reduce((total, item) => total + item.preco * item.qtd, 0)
        },
        
        aplicarDesconto: (percentual) => {
            if(percentual < 0 || percentual > 100){
                throw new Error("Percentual inválido")
            }
            const total = itens.reduce((total, item) => total + item.preco * item.qtd, 0)
            const desconto = total * (percentual / 100)
            return total - desconto
        },
        
        limparCarrinho: () => {
            itens = []
        }

    }   

}

module.exports = {criarCarrinho}