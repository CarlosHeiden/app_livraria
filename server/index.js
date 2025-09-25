// Importa os módulos necessários
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

// Cria uma instância do aplicativo Express
const app = express();
const port = 3001; // Porta em que o servidor irá rodar

// Habilita o uso de CORS para permitir requisições do frontend
app.use(cors());
// Habilita o parsing de JSON para o corpo das requisições
app.use(express.json());

// Configuração da conexão com o banco de dados MySQL
// Substitua 'localhost' se o seu banco estiver em outro servidor
const db = mysql.createConnection({
  host: 'localhost',
  user: 'usuario',  // Nome de usuário do MySQL
  password: 'senha',  // Senha do MySQL
  database: 'senai_db' // Nome do banco de dados
});

// Conecta ao banco de dados
db.connect(err => {
  if (err) {
    console.error('Erro ao conectar ao MySQL:', err);
    return;
  }
  console.log('Conectado com sucesso ao banco de dados MySQL!');
});

// Rota de teste
app.get('/', (req, res) => {
  res.send('Servidor Node.js rodando!');
});

// Rota para cadastrar um novo cliente
app.post('/clientes', (req, res) => {
  const { nome, email, telefone } = req.body;
  const sql = 'INSERT INTO clientes (nome, email, telefone) VALUES (?, ?, ?)';

  db.query(sql, [nome, email, telefone], (err, result) => {
    if (err) {
      console.error('Erro ao inserir cliente:', err);
      // Envia uma resposta de erro para o cliente
      res.status(500).send({ message: 'Erro ao cadastrar cliente.', error: err });
      return;
    }
    // Envia uma resposta de sucesso com o ID do novo cliente
    res.status(201).send({ message: 'Cliente cadastrado com sucesso!', id: result.insertId });
  });
});

// Rota para listar todos os clientes
app.get('/clientes', (req, res) => {
  const sql = 'SELECT * FROM clientes';

  db.query(sql, (err, results) => {
    if (err) {
      console.error('Erro ao buscar clientes:', err);
      res.status(500).send({ message: 'Erro ao buscar clientes.', error: err });
      return;
    }
    // Envia os resultados da consulta
    res.status(200).send(results);
  });
});

// Rota para cadastrar um novo pedido
app.post('/pedidos', (req, res) => {
  const { id_cliente, valor_total, descricao } = req.body;
  const sql = 'INSERT INTO pedidos (id_cliente, valor_total, descricao) VALUES (?, ?, ?)';

  db.query(sql, [id_cliente, valor_total, descricao], (err, result) => {
    if (err) {
      console.error('Erro ao inserir pedido:', err);
      res.status(500).send({ message: 'Erro ao cadastrar pedido.', error: err });
      return;
    }
    res.status(201).send({ message: 'Pedido cadastrado com sucesso!', id: result.insertId });
  });
});

// Rota para listar todos os pedidos com os dados do cliente (usando JOIN)
app.get('/pedidos/detalhes', (req, res) => {
  const sql = `
    SELECT p.id_pedido, p.data_pedido, p.valor_total, p.descricao, c.nome AS nome_cliente, c.email AS email_cliente
    FROM pedidos p
    JOIN clientes c ON p.id_cliente = c.id_cliente
    ORDER BY p.data_pedido DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error('Erro ao buscar pedidos detalhados:', err);
      res.status(500).send({ message: 'Erro ao buscar pedidos detalhados.', error: err });
      return;
    }
    res.status(200).send(results);
  });
});

// Rota para o resumo de pedidos por cliente (usando GROUP BY)
app.get('/clientes/resumo', (req, res) => {
  const sql = `
    SELECT c.nome, COUNT(p.id_pedido) AS total_pedidos, SUM(p.valor_total) AS valor_gasto_total
    FROM clientes c
    JOIN pedidos p ON c.id_cliente = p.id_cliente
    GROUP BY c.id_cliente, c.nome
    ORDER BY valor_gasto_total DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error('Erro ao buscar resumo de clientes:', err);
      res.status(500).send({ message: 'Erro ao buscar resumo de clientes.', error: err });
      return;
    }
    res.status(200).send(results);
  });
});

// Inicia o servidor e escuta na porta definida
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
