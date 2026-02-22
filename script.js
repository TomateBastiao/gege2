// AJUSTE A DATA AQUI (Ano, Mês - 1, Dia, Hora, Minuto)
// Nota: No JavaScript, Janeiro é 0, Fevereiro é 1, etc.
const dataInicio = new Date(2025, 11, 30, 16, 0, 0); 

function atualizarContador() {
    const agora = new Date();
    const diferenca = agora - dataInicio;

    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferenca / 1000 / 60) % 60);
    const segundos = Math.floor((diferenca / 1000) % 60);

    document.getElementById('dias').innerText = dias;
    document.getElementById('horas').innerText = horas;
    document.getElementById('minutos').innerText = minutos;
    document.getElementById('segundos').innerText = segundos;
}

// Atualiza a cada 1 segundo
setInterval(atualizarContador, 1000);
atualizarContador();

function criarCoracao() {
    const coracao = document.createElement('div');
    coracao.classList.add('coracao');
    
    // Escolhe um emoji ou ícone
    coracao.innerText = '❤️';
    
    // Posição horizontal aleatória
    coracao.style.left = Math.random() * 100 + "vw";
    
    // Tamanho aleatório para variar
    coracao.style.fontSize = Math.random() * 20 + 10 + "px";
    
    // Duração da queda aleatória (entre 3 e 6 segundos)
    const duracao = Math.random() * 3 + 3;
    coracao.style.animationDuration = duracao + "s";
    
    document.body.appendChild(coracao);

    // Remove o coração depois que a animação termina para não pesar o site
    setTimeout(() => {
        coracao.remove();
    }, duracao * 1000);
}

// Cria um coração a cada meio segundo
setInterval(criarCoracao, 500);



// AQUI VOCÊ CADASTRA AS SUAS FOTOS POR PASTA
const albuns = {

    'pedido': [
        { src: 'pedido/pedido5.mp4', legenda: 'O pedido', tipo: 'video' },
        { src: 'pedido/pedido3.jpeg', legenda: 'O pedido', tipo: 'foto' },
        { src: 'pedido/pedido4.jpeg', legenda: 'O pedido', tipo: 'foto' },
        { src: 'pedido/pedido1.jpeg', legenda: 'O pedido', tipo: 'foto' },
        { src: 'pedido/pedido2.jpeg', legenda: 'O pedido', tipo: 'foto' },
        
    ],

    'carnaval': [
        { src: 'carnaval/carnaval202611.jpeg', legenda: 'Bloco Caixão', tipo: 'foto' },
        { src: 'carnaval/carnaval202612.jpeg', legenda: 'Bloco Caixão', tipo: 'foto' },
        { src: 'carnaval/carnaval20263.jpeg', legenda: 'Bloco da Praia', tipo: 'foto' },
        { src: 'carnaval/carnaval20264.jpeg', legenda: 'Bloco da Praia', tipo: 'foto' },
        { src: 'carnaval/carnaval20261.jpeg', legenda: 'Bloco da Praia', tipo: 'foto' },
        { src: 'carnaval/carnaval20266.jpeg', legenda: 'Bloco da Praia', tipo: 'foto' },
        { src: 'carnaval/carnaval20267.jpeg', legenda: 'Bloco da Praia', tipo: 'foto' },
        { src: 'carnaval/carnaval20268.jpeg', legenda: 'Bloco da Praia', tipo: 'foto' },
        { src: 'carnaval/carnaval20269.jpeg', legenda: 'Bloco da Praia', tipo: 'foto' },
        { src: 'carnaval/carnaval2026.jpeg', legenda: 'Bloco Chapado', tipo: 'foto' },
        { src: 'carnaval/carnaval20265.jpeg', legenda: 'Bloco Chapado', tipo: 'foto' },
        { src: 'carnaval/carnaval20262.jpeg', legenda: 'Bloco Chapado', tipo: 'foto' },
        { src: 'carnaval/carnaval202610.jpeg', legenda: 'Bloco Chapado', tipo: 'foto' },
        { src: 'carnaval/carnavalvideo.mp4', legenda: 'Bloco Chapado', tipo: 'video' }

    ],

    'praia': [
        { src: 'praia/praia1.jpeg', legenda: 'Praia Janeiro 2026', tipo: 'foto' },
        { src: 'praia/praia2.jpeg', legenda: 'Praia Janeiro 2026', tipo: 'foto' },
        { src: 'praia/praia3.jpeg', legenda: 'Praia Janeiro 2026', tipo: 'foto' },
        { src: 'praia/praia4.jpeg', legenda: 'Praia Janeiro 2026', tipo: 'foto' },
        { src: 'praia/praia5.jpeg', legenda: 'Praia Janeiro 2026', tipo: 'foto' },
        { src: 'praia/praia6.jpeg', legenda: 'Praia Janeiro 2026', tipo: 'foto' },
        { src: 'praia/praia7.mp4', legenda: 'Praia Janeiro 2026', tipo: 'video' },
        { src: 'praia/praia8.jpeg', legenda: 'Praia Janeiro 2026', tipo: 'foto' },
        { src: 'praia/praia9.jpeg', legenda: 'Praia Janeiro 2026', tipo: 'foto' },
        { src: 'praia/praia10.jpeg', legenda: 'Praia Janeiro 2026', tipo: 'foto' },
        { src: 'praia/praia11.jpeg', legenda: 'Praia Janeiro 2026', tipo: 'foto' },
        { src: 'praia/praia12.jpeg', legenda: 'Praia Janeiro 2026', tipo: 'foto' },
        { src: 'praia/praia13.jpeg', legenda: 'Praia Janeiro 2026', tipo: 'foto' },
        { src: 'praia/praia14.jpeg', legenda: 'Praia Janeiro 2026', tipo: 'foto' },
        { src: 'praia/praia15.jpeg', legenda: 'Praia Janeiro 2026', tipo: 'foto' },
        { src: 'praia/praia16.jpeg', legenda: 'Praia Janeiro 2026', tipo: 'foto' },
        { src: 'praia/praia17.jpeg', legenda: 'Praia Janeiro 2026', tipo: 'foto' },
        { src: 'praia/praia18.mp4', legenda: 'Praia Janeiro 2026', tipo: 'video' },
        { src: 'praia/praia19.jpeg', legenda: 'Praia Janeiro 2026', tipo: 'foto' },
        { src: 'praia/praia20.mp4', legenda: 'Praia Janeiro 2026', tipo: 'video' },
        { src: 'praia/praia21.mp4', legenda: 'Praia Janeiro 2026', tipo: 'video' }
    ],

    'Ano novo': [
        { src: 'anonovo/anonovo1.jpeg', legenda: 'Ano novo 2026', tipo: 'foto' },
        { src: 'anonovo/anonovo2.jpeg', legenda: 'Ano novo 2026', tipo: 'foto' },
        { src: 'anonovo/anonovo3.jpeg', legenda: 'Ano novo 2026', tipo: 'foto' },
        { src: 'anonovo/anonovo4.jpeg', legenda: 'Ano novo 2026', tipo: 'foto' },
        { src: 'anonovo/anonovo5.jpeg', legenda: 'Ano novo 2026', tipo: 'foto' },
        { src: 'anonovo/anonovo6.jpeg', legenda: 'Ano novo 2026', tipo: 'foto' },
        { src: 'anonovo/anonovo.mp4', legenda: 'Ano novo 2026', tipo: 'video' }
    ],

    'lazer': [
        { src: 'lazer/lazer1.jpeg', legenda: 'Cachoeira da Geladeira', tipo: 'foto' },
        { src: 'lazer/lazer2.jpeg', legenda: 'Cachoeria da Geladeira', tipo: 'foto' },
        { src: 'lazer/lazer3.jpeg', legenda: 'Cachoeria da Geladeira', tipo: 'foto' },
        { src: 'lazer/lazer4.jpeg', legenda: 'Pagodinho', tipo: 'foto' },
        { src: 'lazer/lazer5.jpeg', legenda: 'Pizzaria', tipo: 'foto' },
        { src: 'lazer/lazer6.jpeg', legenda: 'Aniversário República', tipo: 'foto' },
        { src: 'lazer/lazer7.jpeg', legenda: 'Cachoeira da Geladeira', tipo: 'foto' },
        { src: 'lazer/lazer8.jpeg', legenda: 'Academia', tipo: 'foto' },
        { src: 'lazer/lazer9.jpeg', legenda: 'Festa', tipo: 'foto' },
        { src: 'lazer/lazer10.jpeg', legenda: 'Festa Familia', tipo: 'foto' },
        { src: 'lazer/lazer11.jpeg', legenda: 'Festa Familia', tipo: 'foto' },
        { src: 'lazer/lazer.mp4', legenda: 'Festa', tipo: 'video' },
        { src: 'lazer/lazer1.mp4', legenda: 'Pintando Taças', tipo: 'video' },
        { src: 'lazer/lazer2.mp4', legenda: 'Festa', tipo: 'video' },
        { src: 'lazer/lazer3.mp4', legenda: 'Florinha', tipo: 'video' },
        { src: 'lazer/lazer4.mp4', legenda: 'Desenhando', tipo: 'video' },
        { src: 'lazer/lazer12.jpeg', legenda: 'Fazendo um Burgão', tipo: 'foto' },

    ],

    'bobeiras': [
        { src: 'bobeiras/bobeiras1.mp4', legenda: 'Bobeiras 2026', tipo: 'video' },
        { src: 'bobeiras/bobeiras2.mp4', legenda: 'Bobeiras 2026', tipo: 'video' },
        { src: 'bobeiras/bobeiras3.jpeg', legenda: 'Bobeiras 2026', tipo: 'foto' },
        { src: 'bobeiras/bobeiras4.mp4', legenda: 'Bobeiras 2026', tipo: 'video' },
        { src: 'bobeiras/bobeiras5.jpeg', legenda: 'Bobeiras 2026', tipo: 'foto' },
        { src: 'bobeiras/bobeiras6.mp4', legenda: 'Bobeiras 2026', tipo: 'video' },
        { src: 'bobeiras/bobeiras7.jpeg', legenda: 'Bobeiras 2026', tipo: 'foto' },
        { src: 'bobeiras/bobeiras8.jpeg', legenda: 'Bobeiras 2026', tipo: 'foto' },
        { src: 'bobeiras/bobeiras9.jpeg', legenda: 'Bobeiras 2026', tipo: 'foto' },
        { src: 'bobeiras/bobeiras10.jpeg', legenda: 'Bobeiras 2026', tipo: 'foto' },
        { src: 'bobeiras/bobeiras11.jpeg', legenda: 'Bobeiras 2026', tipo: 'foto' },
        { src: 'bobeiras/bobeiras12.jpeg', legenda: 'Bobeiras 2026', tipo: 'foto' },
        { src: 'bobeiras/bobeiras13.jpeg', legenda: 'Bobeiras 2026', tipo: 'foto' },
        { src: 'bobeiras/bobeiras14.jpeg', legenda: 'Bobeiras 2026', tipo: 'foto' },
        { src: 'bobeiras/bobeiras15.jpeg', legenda: 'Bobeiras 2026', tipo: 'foto' },  
        { src: 'bobeiras/bobeiras16.jpeg', legenda: 'Bobeiras 2026', tipo: 'foto' },      
        
    ],

    'fofinhas': [
        { src: 'fofinhas/fofinhas1.mp4', legenda: 'Te amo', tipo: 'video' },
        { src: 'fofinhas/fofinhas2.jpeg', legenda: 'Te amo', tipo: 'foto' },
        { src: 'fofinhas/fofinhas3.jpeg', legenda: 'Te amo', tipo: 'foto' },
        { src: 'fofinhas/fofinhas4.jpeg', legenda: 'Te amo', tipo: 'foto' },
        { src: 'fofinhas/fofinhas5.jpeg', legenda: 'Te amo', tipo: 'foto' },
        { src: 'fofinhas/fofinhas6.jpeg', legenda: 'Te amo', tipo: 'foto' },
        { src: 'fofinhas/fofinhas7.jpeg', legenda: 'Te amo', tipo: 'foto' },
        { src: 'fofinhas/fofinhas8.jpeg', legenda: 'Te amo', tipo: 'foto' },
        { src: 'fofinhas/fofinhas9.jpeg', legenda: 'Te amo', tipo: 'foto' },
        { src: 'fofinhas/fofinhas10.jpeg', legenda: 'Te amo', tipo: 'foto' },
        { src: 'fofinhas/fofinhas11.jpeg', legenda: 'Te amo', tipo: 'foto' },
        { src: 'fofinhas/fofinhas12.jpeg', legenda: 'Te amo', tipo: 'foto' },
        { src: 'fofinhas/fofinhas13.jpeg', legenda: 'Te amo', tipo: 'foto' },
        { src: 'fofinhas/fofinhas14.jpeg', legenda: 'Te amo', tipo: 'foto' },
    ],
};

function abrirAlbum(nomeDoAlbum) {
    const containerPastas = document.getElementById('container-pastas');
    const containerFotos = document.getElementById('container-fotos-internas');
    const btnVoltar = document.getElementById('btn-voltar');
    const titulo = document.getElementById('titulo-galeria');

    // 1. Limpa as fotos que estavam lá antes
    containerFotos.innerHTML = '';

    // 2. Pega as fotos do álbum escolhido
    const fotos = albuns[nomeDoAlbum];

    // 3. Cria as fotos na tela
    fotos.forEach(item => {
    const div = document.createElement('div');
    div.classList.add('foto-item');

    if (item.tipo === 'video') {
        // Se for vídeo, cria um elemento de vídeo
        div.innerHTML = `
            <video src="${item.src}" muted loop onmouseover="this.play()" onmouseout="this.pause()" 
                   style="width: 100%; height: 250px; object-fit: cover; cursor: pointer;"
                   onclick="abrirZoomVideo('${item.src}', '${item.legenda}')">
            </video>
            <p>${item.legenda} 🎥</p>
        `;
    } else {
        // Se for foto, mantém o código anterior
        div.innerHTML = `
            <img src="${item.src}" onclick="abrirZoom('${item.src}', '${item.legenda}')" 
                 style="cursor: zoom-in; width: 100%; height: 250px; object-fit: cover;">
            <p>${item.legenda}</p>
        `;
    }
    containerFotos.appendChild(div);
});

    // 4. Troca o que aparece na tela
    containerPastas.style.display = 'none';
    containerFotos.style.display = 'flex';
    btnVoltar.style.display = 'block';
    titulo.innerText = "Álbum: " + nomeDoAlbum.charAt(0).toUpperCase() + nomeDoAlbum.slice(1);
}

function voltarParaPastas() {
    document.getElementById('container-pastas').style.display = 'flex';
    document.getElementById('container-fotos-internas').style.display = 'none';
    document.getElementById('btn-voltar').style.display = 'none';
    document.getElementById('titulo-galeria').innerText = "Nossas Memórias";
}

function abrirZoom(src, legenda) {
    exibirMedia(src, legenda, 'foto');
}

function abrirZoomVideo(src, legenda) {
    exibirMedia(src, legenda, 'video');
}

function exibirMedia(src, legenda, tipo) {
    const lightbox = document.getElementById('lightbox');
    const container = document.getElementById('media-container');
    const caption = document.getElementById('caption');

    container.innerHTML = '';

    let mediaElement;
    if (tipo === 'video') {
        mediaElement = document.createElement('video');
        mediaElement.src = src;
        mediaElement.controls = true;
        mediaElement.autoplay = true;
    } else {
        mediaElement = document.createElement('img');
        mediaElement.src = src;
        
        // CRIA O BOTÃO DE DOWNLOAD (TRANSFERIR) PARA FOTOS
        const btnDownload = document.createElement('a');
        btnDownload.href = src;
        btnDownload.download = legenda || 'nossa-memoria';
        btnDownload.innerHTML = '📥 Baixar Foto';
        btnDownload.className = 'btn-download-foto';
        btnDownload.onclick = (e) => e.stopPropagation(); // Não deixa fechar o zoom ao clicar
        
        // Adiciona o botão logo abaixo da legenda (ou onde preferir)
        setTimeout(() => caption.appendChild(btnDownload), 0);
    }

    mediaElement.classList.add('media-zoom');
    mediaElement.onclick = (e) => e.stopPropagation(); 
    
    container.appendChild(mediaElement);
    caption.innerText = legenda + " "; // Espaço para o botão não colar no texto
    lightbox.style.display = 'flex';
}

function fecharZoom() {
    document.getElementById('lightbox').style.display = 'none';
    document.getElementById('media-container').innerHTML = ''; // Limpa ao fechar
}
    // 1. Esconde a imagem completamente
    imgZoom.style.display = 'none';

    // 2. Configura o vídeo
    videoZoom.src = src;
    videoZoom.style.display = 'block'; // Mostra o elemento
    
    // 3. Força o navegador a reconhecer o vídeo
    videoZoom.load(); 
    
    caption.innerText = legenda;
    lightbox.style.display = 'flex';

    // 4. Tenta dar o play
    videoZoom.play();




// Atualize sua função fecharZoom para pausar o vídeo ao sair
function fecharZoom() {
    const lightbox = document.getElementById('lightbox');
    const container = document.getElementById('media-container');

    // 1. Esconde o fundo preto
    lightbox.style.display = 'none';

    // 2. Remove o vídeo ou foto de dentro do HTML
    // Isso mata o processo do vídeo e silencia o áudio na hora
    container.innerHTML = '';
}