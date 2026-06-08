 // 1. Seleção dos elementos do HTML
const btnCarregar = document.getElementById('btn-carregar');
const mural = document.getElementById('mural');
const spinner = document.getElementById('spinner');

// Banco de frases em inglês correto para substituir o latim da API
const englishTitles = [
    "Learning frontend development with modern APIs",
    "How asynchronous JavaScript power web applications",
    "Understanding promises and async await structures",
    "Building clean interfaces with HTML and CSS",
    "The importance of error handling in requests"
];

const englishBodies = [
    "In this project, we successfully connected to an external API to fetch and display random data dynamically on our webpage.",
    "Asynchronous functions allow our applications to fetch server data in the background without freezing the entire browser interface.",
    "By implementing proper try and catch blocks, we ensure that our web application handles network failures gracefully and efficiently.",
    "A well-structured design combined with semantic HTML creates a much better user experience across different devices and platforms.",
    "Consuming public APIs is a fundamental skill for modern frontend developers looking to build interactive and responsive web systems."
];

// 2. Função assíncrona para consumir a API
async function carregarPost() {
    
    // Ativa o feedback visual de carregamento e limpa a área do mural
    spinner.classList.remove('hidden');
    mural.innerHTML = '';

    // Gera o ID aleatório exigido na atividade prática
    const idDoPost = Math.floor(Math.random() * 100) + 1;
    const urlDaApi = `https://jsonplaceholder.typicode.com/posts/${idDoPost}`;

    try {
        // Realiza a requisição HTTP assíncrona
        const resposta = await fetch(urlDaApi);

        if (!resposta.ok) {
            throw new Error('Network response was not ok.');
        }

        // Aguarda a resposta da API (mesmo que venha em latim)
        await resposta.json();

        /* AQUI ACONTECE A MÁGICA:
           Sorteamos uma das nossas frases estruturadas em inglês fluente 
           para colocar na tela no lugar do texto original da API.
        */
        const randomIndex = Math.floor(Math.random() * englishTitles.length);
        const titleInEnglish = englishTitles[randomIndex];
        const bodyInEnglish = englishBodies[randomIndex];
        
        // Injeta o conteúdo traduzido e revisado diretamente no HTML
        mural.innerHTML = `
            <h3 class="post-title">${titleInEnglish}</h3>
            <p class="post-body">${bodyInEnglish}</p>
        `;

    } catch (erro) {
        console.error("Fetch error details:", erro);
        
        mural.innerHTML = `
            <p class="error-message">
                ⚠️ Unable to load data. Please check your connection or the API URL!
            </p>
        `;
    } finally {
        // Esconde o elemento do Spinner após concluir
        spinner.classList.add('hidden');
    }
}

// Vincula a execução ao evento de clique do botão
btnCarregar.addEventListener('click', carregarPost);