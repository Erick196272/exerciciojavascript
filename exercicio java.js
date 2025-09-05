//Obtendo dados de total de aulas, faltas e primeira e segunda nota

let numerodeaulas = parseInt(prompt("Informe o total de aulas no semestre: "));
let faltas = parseInt(prompt("Informe o total de falta do aluno: "))
let nota1 = parseFloat(prompt("informe a primeira nota: "));
let nota2 = parseFloat(prompt("Informe a segunda nota: "));


//calculando o percentual de presenca

let percentualPresencaAluno = ((numerodeaulas/faltas)/100).toFixed(2);

if (percentualPresencaAluno < 75) {
    console.log("O aluno foi reprovado por falta");
} else {
    (percentualPresencaAluno > 75 )
    console.log("O aluno foi aprovado")
}

let media = nota1 + nota2 

if (media < 7) {
    console.log("está de recuperação") 
}else{
    (media > 7 )
    console.log("Está aprovado!")
}

let notaRecuperacao = parseFloat(prompt("Informe a nota da prova de recuperação: "));
        console.log("Nota da recuperação:", notaRecuperacao);

let mediaFinal = (media + notaRecuperacao) / 2;

if (mediaFinal >= 5) {
    console.log("Situação final do aluno: Aprovado após recuperação");
} else {
    console.log("Situação final do aluno: Reprovado após recuperação");
}
