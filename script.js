// Array de objetos com seus projetos
const projetos = [
    {
        titulo: "Landing Page Elegante",
        descricao: "Desenvolvimento de uma página com design limpo e responsivo, focado na experiência do usuário."
    },
    {
        titulo: "Sistema de Cadastro",
        descricao: "Aplicação web para gerenciamento de dados com interface intuitiva e moderna."
    },
    {
        titulo: "Loja Virtual",
        descricao: "E-commerce completo com carrinho de compras e integração com métodos de pagamento."
    }
];

// Função para renderizar os projetos dinamicamente
function carregarProjetos() {
    const container = document.getElementById('lista-projetos');
    
    projetos.forEach(projeto => {
        const card = document.createElement('div');
        card.className = 'projeto-card';
        card.innerHTML = `
            <h3>${projeto.titulo}</h3>
            <p>${projeto.descricao}</p>
        `;
        container.appendChild(card);
    });
}

// Executa quando a página carrega
window.onload = carregarProjetos;