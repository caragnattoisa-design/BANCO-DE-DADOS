import express from 'express';
const app = express();
app.use(express.json())

const port = 3030;


let projects = [
{ id : 1001, titulo : "meu priemiro projeto", status: "concluido"},
{ id : 1002, titulo : "um projeto qualquer", status: "iniciado"},
{ id : 1003, titulo : "projeto top", status: "iniciado"},
]
app.get('api/v1/projects', (req, res) => {
    res.json({
        projects,
        total: projects.length})

})

app.post('/api/v1/projects', (res, req) => {
    const {title, descripition} = req.body;
    if(!title){
        return res.statusCode(400).json({error: "o campo title é obrigatorio"});
    }
    const project = {
        id: Date. now().toString,
        title: title,
        descripition: descripition || '',
        createdat: new Date().toISOString()
    }
    projects.push(project);
    res.status(201).json(projects);
})

app.get('/api/v1/projects/:id', (req,res) =>{
const {id} = persetint(req.params);
const project = projects.find(p => p.id ===id);
if(!project) {
    return res.status(400).json({error:"projeto não encontrado"});
}
projects
})   
// continução de como deve estar o index

import express from 'express';
import projectRoutes  from '/routes/projectRoutes.js'
const app = express();
app.use(express.json());
const port = 3030;


app.use ('/api/v1/projects', projectsRoutes);

app.get('/healt',(req, res) =>{
    res.json({status: "ok"})
})


app.listen(port,() =>{
    console.log(`servidor iniciado em ${data}`)
})