// Matriz com a palavra e o tema
var sPerguntas = [
    ["CARAMBOLA", "FRUTA"], ["JABOTICABA", "FRUTA"], ["JAMBO", "FRUTA"],
    ["CUPUACU", "FRUTA"], ["PITOMBA", "FRUTA"], ["FORTALEZA", "CIDADE"],
    ["HOLAMBRA", "CIDADE"], ["TERESÓPOLIS", "CIDADE"], ["HORTOLÂNDIA", "CIDADE"],
    ["CARAPICUBA", "CIDADE"], ["ALICATE", "FERRAMENTA"], ["MARTELO", "FERRAMENTA"],
    ["SERRA TICO-TICO", "FERRAMENTA"], ["FORMAO", "FERRAMENTA"], ["CHAVE DE FENDA", "FERRAMENTA"],
    ["ALMOFADA", "OBJETO"], ["JORNAL", "OBJETO"], ["BOLSAS", "OBJETO"],
    ["PALITO DE DENTE", "OBJETO"], ["CHURRASQUEIRA", "OBJETO"], ["STROGONOFF", "COMIDA"],
    ["LASANHA", "COMIDA"], ["MACARRONADA", "COMIDA"], ["FRANGO XADREZ", "COMIDA"],
    ["CANELONE", "COMIDA"], ["FARROWILLYS", "CARRO"], ["SANTANA", "CARRO"],
    ["VARIANT", "CARRO"], ["RENEGATE", "CARRO"], ["VIRTUS", "CARRO"],
    ["ROSA", "FLOR"], ["GÉRBERA", "FLOR"], ["CALANCHUÉ", "FLOR"],
    ["ORQUIDEA", "FLOR"], ["LIRIO", "FLOR"], ["VIOLAO", "INSTRUMENTO MUSICAL"],
    ["SAXOFONE", "INSTRUMENTO MUSICAL"], ["UKULELE", "INSTRUMENTO MUSICAL"],
    ["ESCALETA", "INSTRUMENTO MUSICAL"], ["TROMBONE", "INSTRUMENTO MUSICAL"],
    ["ADAM SANDLER", "ATOR"], ["WILL SMITH", "ATOR"], ["JOHNNY DEPP", "ATOR"],
    ["BRAD PITT", "ATOR"], ["DAWNE JOHNSON", "ATOR"], ["JULIA ROBERTS", "ATRIZ"],
    ["MERYL STREEP", "ATRIZ"], ["BRIE ARSON", "ATRIZ"], ["SCARLETT JOHANSSON", "ATRIZ"],
    ["ZOE SALDANA", "ATRIZ"], ["PATO DONALD", "PERSONAGEM"], ["HOMEM DE FERRO", "PERSONAGEM"],
    ["CAPITÃO AMERICA", "PERSONAGEM"], ["CORINGA", "PERSONAGEM"], ["AQUAMAN", "PERSONAGEM"],
    ["SPACE INVADERS", "JOGOS"], ["PAC-MAN", "JOGOS"], ["HALF-LIFE", "JOGOS"],
    ["CALL OF DUTY", "JOGOS"], ["MINECRAFT", "JOGOS"]
];

var iSorteados = [];
var iJogada = 0;
var sPalavraSorteada = "";
var iAcertos = 0;
var iErro = 0;
var cLetraClicada = "";
var sLetras = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];
var iCertas = 0, iErradas = 0;

// Cria os botões do teclado dinamicamente
function criaTeclado() {
    var divLetras = document.getElementById("letras");
    divLetras.innerHTML = "";
    for (var i = 0; i < sLetras.length; i++) {
        var btn = document.createElement("button");
        btn.setAttribute("type", "button");
        btn.setAttribute("id", sLetras[i]);
        btn.setAttribute("value", sLetras[i]);
        btn.innerHTML = sLetras[i];
        btn.onmousedown = function() { Confere(this.value); };
        btn.onmouseup = function() { acabou(); };
        divLetras.appendChild(btn);
    }
}

// Cria os espaços das letras
function criaLetras(sPalavra) {
    var formula = document.getElementById("tenta");
    formula.innerHTML = "";
    var j = 0;
    sPalavraSorteada = limpa(sPalavra);
    
    for (var i = 0; i < sPalavra.length; i++) {
        if (sPalavra[i] != ' ') {
            var letra = document.createElement("input");
            letra.setAttribute("type", "text");
            letra.setAttribute("name", "tenta" + j);
            letra.setAttribute("id", "tenta" + j);
            letra.setAttribute("maxlength", "1");
            letra.setAttribute("size", "1");
            letra.setAttribute("disabled", true);
            formula.appendChild(letra);
            j++;
        } else {
            if (j > 0) {
                document.getElementById("tenta" + (j-1)).style.marginRight = "20px";
            }
        }
    }
    
    document.getElementById("tema").innerHTML = "TEMA: " + sPerguntas[iSorteados[iJogada]][1] + " - " + sPalavraSorteada.length + " letras";
}

// Sorteia a palavra
function sorteia() {
    criaTeclado();
    for (var m = 0; m < sPerguntas.length; m++) {
        iSorteados.push(m);
    }
    iSorteados = shuffleArray(iSorteados);
    criaLetras(sPerguntas[iSorteados[iJogada]][0]);
}

// Confere a letra clicada
function Confere(cLetra) {
    cLetraClicada = cLetra;
    var lAchou = false;
    
    for (var i = 0; i < sPalavraSorteada.length; i++) {
        if (cLetra == sPalavraSorteada.charAt(i)) {
            document.getElementById("tenta" + i).value = cLetra;
            iAcertos++;
            document.getElementById("acerto").innerHTML = "ACERTOS: " + iAcertos;
            lAchou = true;
        }
    }
    
    if (!lAchou) {
        iErro++;
        document.getElementById("imagem").src = "images/forca" + (iErro + 1) + ".png";
    }
}

// Verifica se o jogo acabou
function acabou() {
    var lAcabou = false;
    
    if (iAcertos == sPalavraSorteada.length) {
        lAcabou = true;
        alert("Parabéns, você conseguiu!");
        iCertas++;
    } else if (iErro == 6) {
        lAcabou = true;
        alert("Você foi batido!!!!!");
        iErradas++;
    }
    
    document.getElementById(cLetraClicada).disabled = true;
    
    if (lAcabou) {
        for (var i = 0; i < sPalavraSorteada.length; i++) {
            var input = document.getElementById("tenta" + i);
            if (input) input.remove();
        }
        
        iJogada++;
        document.getElementById("palcerta").innerHTML = "PALAVRAS CERTAS: " + iCertas + "<br>PALAVRAS ERRADAS: " + iErradas;
        
        if (iJogada < iSorteados.length) {
            criaLetras(sPerguntas[iSorteados[iJogada]][0]);
            iAcertos = 0;
            iErro = 0;
            document.getElementById("acerto").innerHTML = "ACERTOS: " + iAcertos;
            document.getElementById("imagem").src = "images/forca1.png";
            
            for (var j = 0; j < sLetras.length; j++) {
                var btn = document.getElementById(sLetras[j]);
                if (btn) btn.disabled = false;
            }
        } else {
            alert("Fim de jogo! Você completou todas as palavras!");
        }
    }
}

// Função para misturar o array
function shuffleArray(d) {
    for (var c = d.length - 1; c > 0; c--) {
        var b = Math.floor(Math.random() * (c + 1));
        var a = d[c];
        d[c] = d[b];
        d[b] = a;
    }
    return d;
}

// Função para tirar espaços e acentos
function limpa(sItem) {
    var sResultado = sItem;
    sResultado = sResultado.replace(/ /g, "");
    sResultado = sResultado.normalize('NFD').replace(/[\u0300-\u036F]/g, "");
    return sResultado.toUpperCase();
}