const vendas = [150, 0, null, 300, 50, 10, 1200, "CANCELADA", 55];

let total = 0; 

for (let i = 0; i < vendas.length; i++) {
  const venda = vendas[i];


  if (typeof venda === "number" && venda > 0) {
    const vendaComImposto = venda * 0.9; 
    total += vendaComImposto; 
  }
}

console.log("Faturamento final (imperativo): R$", total.toFixed(2));




const ehVendaValida = (v) => typeof v === "number" && v > 0;


const aplicarImposto = (v) => v * 0.9;


const faturamento = vendas
  .filter(ehVendaValida)
  .map(aplicarImposto)
  .reduce((total, v) => total + v, 0);

console.log("Faturamento final (funcional): R$", faturamento.toFixed(2));

