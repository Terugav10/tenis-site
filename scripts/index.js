const precobase = 200;        
const desconto = 0.1;
const frete = 23;



const valorDesconto = precobase * desconto;
const precofinal = precobase - valorDesconto;

document.getElementById('preco-final').innerText = precofinal;


const valorcomfrete = precofinal + frete;

document.getElementById('frete').innerText = valorcomfrete;