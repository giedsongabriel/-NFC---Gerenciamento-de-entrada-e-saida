module.exports = function (req, res) {
    return res.status(200).json({
        mensagem: "API funcionando!",
        metodo: req.method
    });
};