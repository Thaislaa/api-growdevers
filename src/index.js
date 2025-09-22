import express from "express";
import * as dotenv from "dotenv";
import { growdevers } from "./dados.js";
import { randomUUID } from "crypto";
import {middlewaresHello, middlewaresLogBody, middlewaresBloqueiaAtualizacao, 
        verificaIdExistente, verificaCamposValidos} from "./middlewares.js";
import cors from 'cors';
dotenv.config();

const porta = process.env.PORT;

const app = express();
app.use(express.json());
app.use(cors());

// -> Criar Rotas

// GET /growdevers - Listar Growdevers
app.get("/growdevers", [middlewaresHello], (req, res) => {
    try {
        let dados = growdevers;

        const { idade, nome, email, email_includes, matriculado } = req.query;

        if (idade) {
            dados = dados.filter((item) => item.idade == Number(idade));
        }

        if (email) {
            dados = dados.filter((item) => item.email === email);
        }

        if (email_includes) {
            dados = dados.filter((item) => item.email.includes(email_includes));
        }

        if (nome) {
            dados = dados.filter((item) => item.nome.includes(nome));
        }

        if (matriculado) {
            dados = dados.filter((item) => String(item.matriculado) === matriculado);
        }

        res.status(200).send({
            ok: true,
            mensagem: "Growdevers Listados com Sucesso!",
            dados
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    }
});

// GET /growdevers/:id - Lista Growdever por id
app.get("/growdevers/:id", [middlewaresHello, verificaIdExistente], (req, res) => {
    try {
        // Entrada
        const { id } = req.params;
        // Processamento
        const growdever = req.growdever;
        // Saída
        res.status(200).send({
            ok: true,
            mensagem: "Growdever Encontrado com Sucesso!",
            growdever
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    }
});

// POST /growdevers - Criar Growdever
app.post("/growdevers", [middlewaresHello, middlewaresLogBody, verificaCamposValidos], (req, res) => {
    try {
        // Entrada
        const body = req.body;
        const novoGrowdev = ({
            id: randomUUID(),
            nome: body.nome,
            idade: body.idade,
            email: body.email,
            matriculado: body.matriculado
        });
        // Processamento
        growdevers.push(novoGrowdev);
        // Saída
        res.status(201).send({
            ok: true,
            mensagem: "Growdever Criado com Sucesso!",
            novoGrowdev
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    }
});

// PUT /growdevers/:id - Atualizar Growdever por id
app.put("/growdevers/:id", [middlewaresHello, middlewaresLogBody, middlewaresBloqueiaAtualizacao, verificaIdExistente,  verificaCamposValidos], (req, res) => {
    try {
        // Entrada
        const { id } = req.params;
        const { nome, idade, email, matriculado } = req.body;
        // Processamento
        const growdever = req.growdever;
        growdever.nome = nome;
        growdever.idade = idade;
        growdever.email = email;
        growdever.matriculado = matriculado;
        //Saída
        res.status(200).send({
            ok: true,
            mensagem: "Growdever Atualizado com Sucesso!",
            growdever
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    }
});

// PATCH /growdevers/:id - Toggle do campo matriculado
app.patch("/growdevers/:id", [middlewaresHello, verificaIdExistente], (req, res) => {
    try {
        // Entrada
        const { id } = req.params;
        // Processamento
        const growdever = req.growdever;
       
        if (!growdever.matriculado) {
            growdever.matriculado = true
        } else {
            growdever.matriculado = false
        }
        // Saída
        res.status(200).send({
            ok: true,
            mensagem: "Matrícula do Growdever Atualizado com Sucesso!",
            growdever
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    }
});

// DELETE /growdevers/:id - Deletar growdever por id
app.delete("/growdevers/:id", [middlewaresHello, verificaIdExistente], (req, res) => {
    try {
        const growdeverIndex = growdevers.findIndex((growdever) => growdever.id === req.growdever.id);
        growdevers.splice(growdeverIndex, 1); // remove 
        // Saída
        res.status(200).send({
            ok: true,
            mensagem: "Growdever Excluído com Sucesso!",
            growdevers
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    }
});

app.listen(porta, () => {
    console.log("O servidor está executando na porta " + porta);
});

