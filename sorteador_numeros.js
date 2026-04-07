let quantidadeSorteada = 0;

//função responsável por receber os valores nos campos e gerar a quantidade de números aleatórios entre o range informado
function sortear(){
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let de = parseInt(document.getElementById('de').value);
    let ate = parseInt(document.getElementById('ate').value);

    let sorteados = [];
    
    if(validaCampoVazio()){
        if(verificaLimites()){
            if(verificaDisponibilidade()){
                if(quantidadeSorteada < 5){
                    quantidadeSorteada++;
                    for (let i = 1; i <= quantidade; i++){
                        sorteados.push(geraNumeroUnico(de, ate, sorteados));           
                    }
                    exibirTextoTela('h2', `Números sorteados: ${sorteados.join(', ')}.`);  
                }else{
                    exibirTextoTela('h2', `Você atingiu a quantidade máxima de números sorteados!`);
                    document.getElementById('btn-sortear').setAttribute('disabled', true); 
                    habilitaReiniciar();
                } 
            }
        }
        return sorteados;
    }
}

//função responsável por validar se os campos estão vazios, exibindo mensagens de erro específicas para cada campo caso estejam.
function validaCampoVazio(){
    let quantidade = document.getElementById('quantidade').value;
    let de = document.getElementById('de').value;
    let ate = document.getElementById('ate').value;

    if (quantidade == '' && de == '' && ate == ''){
        exibirTextoTela('h2', `Você precisa informar um valor em cada campo!`);
        return false;
    }else if(quantidade == ''){
        exibirTextoTela('h2', `Você precisa informar um número no campo 'Quantidade de números!`);
        return false;
    }else if(de == ''){
        exibirTextoTela('h2', `Você precisa informar um número no campo 'Do número'!`);
        return false;
    }else if(ate == ''){
        exibirTextoTela('h2', `Você precisa informar um número no campo 'Até o número'!`);
        return false;
    }
    return true;
}

//função responsável por verificar se os valores informados nos campos estão dentro dos limites estabelecidos (quantidade máxima de números, relação entre os campos 'Do número' e 'Até o número')
function verificaLimites(){
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let de = parseInt(document.getElementById('de').value);
    let ate = parseInt(document.getElementById('ate').value);

    if (quantidade > 100){
        exibirTextoTela('h2', `A quantidade ${quantidade} é muito alta. Indique uma quantidade menor!`);
        return false;
    }

    if (de > ate){
        exibirTextoTela('h2', `O campo 'Do número' não pode ser maior que 'Até o número'!`);
        return false;
    }

    return true;
}

//função responsável por verificar se é possível sortear a quantidade de números solicitada, considerando o intervalo informado.
function verificaDisponibilidade(){
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let de = parseInt(document.getElementById('de').value);
    let ate = parseInt(document.getElementById('ate').value);

    let intervaloDisponivel = ate - de +1;

    if(quantidade > intervaloDisponivel){
        exibirTextoTela('h2', `Não é possível sortear ${quantidade} números entre ${de} e ${ate}! 
        O máximo disponível para esse intervalo é ${intervaloDisponivel} números.`);
        return false;
    }

    return true;

}

//função responsável por gerar um número aleatório dentro do intervalo informado, garantindo que ele seja único em relação aos números já sorteados.
function geraNumeroUnico(de, ate, sorteados){
    let numeroAleatorio = parseInt(Math.random() * (ate - de + 1) + de);
  
    while (sorteados.includes(numeroAleatorio)){
        numeroAleatorio = parseInt(Math.random() * (ate - de + 1) + de);
    }

    return numeroAleatorio;
}

//função responsável por alterar textos de tags (p, h1 e etc.)
function exibirTextoTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

//função responsável por reiniciar o jogo (voltar todos os campos para o padrão inicial)
function reiniciar(){
    quantidadeSorteada = 0;
    document.getElementById('quantidade').value = '';
    document.getElementById('de').value = '';
    document.getElementById('ate').value = '';    
    document.getElementById('btn-sortear').removeAttribute('disabled');
    document.getElementById('btn-reiniciar').setAttribute('disabled', true);
    exibirTextoTela('h2', 'Números sorteados:  nenhum até agora.'); 
}

//função responsável por habilitar o botão de reiniciar, alterando o nome de sua classe.
function habilitaReiniciar(){
   document.getElementById('btn-reiniciar').removeAttribute('disabled'); 
}
