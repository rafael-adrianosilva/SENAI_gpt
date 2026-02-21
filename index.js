function mudarTema(){
    var robertinho = document.querySelector('body');
    robertinho.classList.toggle('light-mode');
}

var botao = document.querySelector('#toggle-mode');
botao.addEventListener('click', mudarTema);