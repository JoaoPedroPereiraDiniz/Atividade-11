const filmes = [
    {
        id: 1,
        titulo: "Interestelar",
        descricao: "Uma missão espacial em busca da sobrevivência da humanidade.",
        conteudo: "A Terra está passando por uma crise ambiental e um grupo de astronautas viaja pelo espaço em busca de um novo lar para a humanidade.",
        diretor: "Christopher Nolan",
        categoria: "Ficção Científica",
        ano: 2014,
        imagem: "https://th.bing.com/th/id/R.20d5513da601456ecd88de0cb34d5f89?rik=YHRJBx4fC%2bVCoQ&riu=http%3a%2f%2fwww.hdwallpapers.in%2fdownload%2finterstellar_2014-3840x2160.jpg&ehk=uWe3RnLviitQpQW8wt%2fMsVTaYD9sxW2C7EVbmw4hmOk%3d&risl=&pid=ImgRaw&r=0"
    },

    {
        id: 2,
        titulo: "Vingadores: Ultimato",
        descricao: "Os heróis se unem para derrotar Thanos.",
        conteudo: "Após os acontecimentos devastadores causados por Thanos, os Vingadores precisam reunir forças para restaurar o universo.",
        diretor: "Irmãos Russo",
        categoria: "Ação",
        ano: 2019,
        imagem: "https://1.bp.blogspot.com/-7FNBHzcdHxY/XMHt33fOo7I/AAAAAAAAGU0/WOSwjDsuuIUKi6rRHcgAuCiIq3w4rJjHQCK4BGAYYCw/s1600/vingadores%2B-%2Bultimato.png"
    },

    {
        id: 3,
        titulo: "Coringa",
        descricao: "A origem do vilão mais famoso de Gotham.",
        conteudo: "Arthur Fleck enfrenta problemas psicológicos e sociais que o levam a se transformar no temido Coringa.",
        diretor: "Todd Phillips",
        categoria: "Drama",
        ano: 2019,
        imagem: "https://upload.wikimedia.org/wikipedia/en/e/e1/Joker_%282019_film%29_poster.jpg"
    }
];



function carregarFilmes() {

    const listaFilmes = document.getElementById("lista-filmes");

    if (!listaFilmes) {
        return;
    }

    filmes.forEach(filme => {

        listaFilmes.innerHTML += `
        
            <div class="card">

                <img src="${filme.imagem}" alt="${filme.titulo}">

                <div class="card-conteudo">

                    <h2>${filme.titulo}</h2>

                    <p>${filme.descricao}</p>

                    <a class="botao" href="detalhes.html?id=${filme.id}">
                        Ver detalhes
                    </a>

                </div>

            </div>

        `;
    });
}



function carregarDetalhes() {

    const detalhesFilme = document.getElementById("detalhes-filme");

    if (!detalhesFilme) {
        return;
    }

    const parametros = new URLSearchParams(window.location.search);

    const id = parametros.get("id");

    const filme = filmes.find(item => item.id == id);

    if (filme) {

        detalhesFilme.innerHTML = `

            <img src="${filme.imagem}" alt="${filme.titulo}">

            <h2>${filme.titulo}</h2>

            <p><strong>Categoria:</strong> ${filme.categoria}</p>

            <p><strong>Diretor:</strong> ${filme.diretor}</p>

            <p><strong>Ano:</strong> ${filme.ano}</p>

            <p>${filme.conteudo}</p>

            <a class="botao" href="index.html">
                Voltar
            </a>

        `;
    }

}

carregarFilmes();

carregarDetalhes();