const express = require('express');

const app = express();

app.use(express.static('public'));

app.set('view engine', 'ejs');

// Página Home

app.get("/", function(req,res){
      res.render('index')  
});

// Página Reajuste

app.get("/reajuste", function(req,res){
      let valor = 1500
      let reajuste = (10/100)*500 + valor;
      res.render('reajuste', {
            valor,reajuste
      })  
});

// Pagína Imc 

app.get("/imc", function(req,res){
      let peso = 100;
      let altura = 1.80;
      let imc =  peso / (altura * altura);

      let condicao = ''

      if (imc < 18.5) {

            condicao = 'Abaixo do peso'

      } else if (imc >= 18.5 && imc <= 24.9) {

            condicao= 'Peso ideal'

      } else if (imc >= 25 && imc <= 29.9) {

            condicao = 'Levemente acima do peso'

      } else if (imc >= 30 && imc <= 34.9) {

            condicao = 'Obesidade grau I'

      } else if (imc >= 35 && imc <= 39.9) {

            condicao = 'Obesidade grau II'

      } else {

            condicao = 'Obesidade grau III'
      }

      res.render('imc', {
        imc: imc.toFixed(2),
        condicao
      }) 
});

// Pagína Media Aluno

app.get("/media", function(req,res){
      let nomeAluno = 'Matheus';
      let n1 = 10;
      let n2 = 7;
      let n3 = 10;
      let n4 = 9;
      let media = (n1 + n2 + n3 + n4) / 4;
      let condicaoAluno

      if (media >= 7) {

            condicaoAluno = 'Aprovado'

      } else {

            condicaoAluno = 'Reprovado'
      }

      res.render('media', {
          nomeAluno, condicaoAluno  
      })  
});

// Pagína Forma de Pagamento

app.get("/pagamento", function(req,res){
      res.render('pagamento')  
});

app.listen(8081, () =>
    console.log("Servidor executando na porta 8081")
);