
// // //objetivo é repetir o código uma qtd específica de vezes


// // for (let numero = 1; numero <= 5 ;numero++) {
// //   console.log(numero)
// // }


// // // for (inicializacao; condicao; incremento) {
// // //   //bloco de código
// // // }

// // let i = 0
// // for (; i < 10;) {
// //   console.log(i)
// //   i++
// // }


// // for (let numero = 10; numero >= 1 ;numero-- ) {
// //   console.log(numero)
// // }

// let js = "javascript"

// for (let i = 1; i < js.length + 1; i++) {
//   console.log("javascript:", i)
// }

// console.log(js.length)



let numeroPensamento = 7

let resposta = Number(prompt("Digite o número que estou pensando"))


let i = 0
// while (resposta !== numeroPensamento) {
//   resposta = Number(prompt("Tente de novo. Digite o número que estou pensando"))
//   i++
//   console.log(i)
//   if (i === 2) {
//     resposta = alert("Limite de tentativas excedido! Tente novamente daqui 10 minutos :) ")
//     window.location.href = "/redirecionar.html"
//     break
//   }
// }



//ERRADO. O que não fazer... este código executa o tente novamente mesmo colocando certo na primeira tentativa

do {
  resposta = Number(prompt("Tente de novo.Digite o número que estou pensando"))
  i++
  console.log(i)
  if (i === 2) {
    resposta = alert("Limite de tentativas excedido! Tente novamente daqui 10 minutos :) ")
    window.location.href = "/redirecionar.html"
    break
  }
} while (resposta !== numeroPensamento)
