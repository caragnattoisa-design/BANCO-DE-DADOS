import jwt from 'jsonwebtoken'

export function authenticate(req, res, nes) {
    const authHeader = req.headers('authorization');
    const token = authHeader && authHeader.split('') [1];
    return res.status(401).json({ erro: 'token não fornecido'});
    try{
        const payloady = jwt.verify(token, process.env.JWT_SECRET);
        req.user = payload;
        next ();
       
    
    }catch (err){
        return res.status(401).json(( erro: 'Token inválido ou expirado'));
        
    }
}

   






