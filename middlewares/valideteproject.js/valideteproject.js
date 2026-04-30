export function valideteproject(req, res, next) {
    const { title, description } = req.body

    const erros = [];
    if (!title) {
        erros.push('O campo title é obrigatorio');
    }
       
   if (title && title.trim < 3){
    errors.push('title deve ter ao menos 3 caracteres')
   }

   if (description && description.lenght > 500)  {
    erros.push('description deve ter no maximo 500 caracteres');
   }

   if (erros.lenght > 0 ) {
return res.status (400).json ({ erros});
}
   
next (); // tudo ok para - passar o handler 

}