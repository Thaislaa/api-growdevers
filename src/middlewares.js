import { growdevers } from "./dados.js";

export const middlewaresHello = (req, res, next) => {
    console.log("Hello!!");
    next();
}

export const middlewaresLogBody = (req, res, next) => {
    console.log(req.body);
    next();
}

export const middlewaresBloqueiaAtualizacao = (req, res, next) => {
    try {
        const { matriculado } = req.body;
        if (matriculado === false) {
            return res.status(400).send({
                ok: false,
                mensagem: "Para fazer atualizações é necessário que o Growdever esteja matriculado!"
            })
        }
        next();
    } catch (error) {
        console.log(error);
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        })
    }
}

export const verificaCamposValidos = (req, res, next) => {
    const {nome, idade, email, matriculado} = req.body;
    if(!nome){
        return res.status(400).send({
            ok: false,
            mensagem: "O campo 'nome' não pode estar vazio."
        });
    }

    if(!idade){
        return res.status(400).send({
            ok: false,
            mensagem: "O campo 'idade' não pode estar vazio."
        });
    }

    if(Number(idade) < 18){
        return res.status(400).send({
            ok: false,
            mensagem: "O Growdever deve ser maior de idade."
        });
    }

    if(!email){
        return res.status(400).send({
            ok: false,
            mensagem: "O campo 'email' não pode estar vazio."
        });
    }

    if(matriculado === undefined){
        return res.status(400).send({
            ok: false,
            mensagem: "O campo 'matricula' não pode estar vazio."
        });
    }
    next();
}

export const verificaIdExistente = (req, res, next) => {
    const { id } = req.params;

    const growdever = growdevers.find((growdever) => {
        return growdever.id === id;
    });

    if (!growdever) {
        return res.status(404).send({
            ok: false,
            mensagem: `Nenhum growdever encontrado.`
        });
    }

    req.growdever = growdever;
    next();
};