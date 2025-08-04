let selecionada = null;

document.querySelectorAll('.casa').forEach(casa => {
  casa.addEventListener('click', () => {
    const casas = Array.from(document.querySelectorAll('.casa'));
    const index = parseInt(casa.dataset.index);

    if (selecionada === null) {
      // Seleciona a peça
      if (casa.children.length > 0) {
        selecionada = index;
        casa.style.borderColor = 'red';
      }
    } else {
      moverPeca(selecionada, index, casas);
      casas[selecionada].style.borderColor = '#888';
      selecionada = null;
    }
  });
});

function moverPeca(origem, destino, casas) {
  const diff = Math.abs(origem - destino);

  if (casas[destino].children.length > 0) return; // destino ocupado

  if (diff === 1) {
    // movimento simples
    transferir(origem, destino, casas);
  } else if (diff === 2) {
    const meio = (origem + destino) / 2;
    if (casas[meio].children.length === 1) {
      // pulo válido
      transferir(origem, destino, casas);
    }
  }
}

function transferir(origem, destino, casas) {
  const peca = casas[origem].children[0];
  casas[destino].appendChild(peca);
  verificarVitoria();
}

function verificarVitoria() {
  const casas = Array.from(document.querySelectorAll('.casa'));
  const alvo = ['branca', 'branca', 'branca', '', 'preta', 'preta', 'preta'];

  const estado = casas.map(casa => {
    const p = casa.querySelector('.peca');
    if (!p) return '';
    if (p.classList.contains('preta')) return 'preta';
    if (p.classList.contains('branca')) return 'branca';
    return '';
  });

  if (JSON.stringify(estado) === JSON.stringify(alvo)) {
    document.getElementById('mensagem').textContent = 'Parabéns! Você venceu!';
  }
}
