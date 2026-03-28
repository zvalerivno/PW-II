const express = require('express');

const app = express();

app.use(express.urlencoded({ extended: true}));

app.use(express.static('public'));

app.set('view engine', 'ejs');

// Página Home

app.get("/", function(req,res){
      res.render('index')  
});

// Página Reajuste

app.get("/reajuste", function(req,res){
      res.render('reajuste',{})  
});

app.post("/reajuste" , function(req,res){
      let valor = parseFloat(req.body.valor);
      let reajuste = (10/100)*valor + valor;

      res.render ('reajuste', {
            valor, 
            reajuste
      });
});

// Pagína Imc 

app.get("/imc", function(req,res){
      res.render('imc', {})
});

app.post("/imc", function(req,res){
      let peso = parseFloat(req.body.peso);
      let altura = parseFloat(req.body.altura);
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
      res.render('media', {})
});

app.post("/media", function(req,res){
      let nomeAluno = req.body.nomeAluno;
      let n1 = parseFloat(req.body.n1);
      let n2 = parseFloat(req.body.n2);
      let n3 = parseFloat(req.body.n3);
      let n4 = parseFloat(req.body.n4);
      let media = (n1 + n2 + n3 + n4) / 4;
      let condicaoAluno

      if (media >= 7) {

            condicaoAluno = 'Aprovado'

      } else {

            condicaoAluno = 'Reprovado'
      }

      res.render('media', {
          nomeAluno, 
          media,
          condicaoAluno  
      })  

});

// Pagína Forma de Pagamento

app.get("/pagamento", function(req,res){
      let valorProduto = 1599.99;
      let formaPagamento = 4;
      let total= valorProduto;
      let mensagemFormaPagamento = '';
      let mensagem = '';

      if (formaPagamento === 1) {
            mensagemFormaPagamento = '1 - À Vista em Dinheiro ou Pix';
            total = valorProduto - (valorProduto * 0.15);
            mensagem = 'recebeu 15% de desconto';

      } else if (formaPagamento === 2) {
            mensagemFormaPagamento = '2 - À Vista no cartão de crédito';
            total  = valorProduto - (valorProduto * 0.10);
            mensagem = 'recebe 10% de desconto';

      } else if (formaPagamento === 3) {
            mensagemFormaPagamento = '3 - Parcelado no cartão em duas vezes';
            total = valorProduto;
            mensagem = 'parcelado no cartão em 2x sem juros';

      } else {
            mensagemFormaPagamento = 'Essa Forma de pagamento não existe!';
            total = valorProduto;
            mensagem = 'sem forma de pagamento';
      }
      res.render('pagamento', {
            valorProduto,
            mensagemFormaPagamento,
            total,
            mensagem
      })  
});

app.listen(8081, () =>
    console.log("Servidor executando na porta 8081")
);