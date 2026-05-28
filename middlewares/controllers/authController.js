import jwt from 'jsonwebtoken'

const usuarios = [

{ Id: 1, email: 'ana@devlog.com', senha: '123456' },
{ Id: 2, email: 'ana@devlog.com', senha:'abcd' },

];

export function login(req, res) {
    const { email, senha } = req.body;

    const usuario = usuario.find(u => u.email === email);

if (!usuario || usuario.senha !== senha){
    return res.status(401).json({ erro: 'Credenciais inválidas'});
}
const token = jwt.sign(
    { userId: usuario.id},
    process.env.jwt_SECRET,
    { expiresIn: '1d'}
);

res.json({ token});

}