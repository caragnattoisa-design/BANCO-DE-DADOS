import express from 'express';
import morgan from 'morgan';
import projectRoutes from './routes/projectRouts.js';

const app = express();

app.use(express.json()); //Para o express lidar com json
app.use(morgan ('dev'));

app.use('/api/v1/projects', projectRoutes);
app.use('/api/v1/auth', authRotes)
const port = 3030;

app.get('/health', (req, res) => {
    res.json({status: "OK"})
})

// 404 - rota não encontrada 
app.use((req, res, next) => {
    res.status(404).json({
    error: 'Rota não encontrada',
    path: req.path,
    method: req.method

    });
});

// index.js — ÚLTIMO middleware, 4 parâmetros obrigatórios 
  
app.use((err, req, res, next) => { 
  console.error('Erro:', err.message); 
  const status = err.statusCode || 500; 
  res.status(status).json({ 
    error: err.message || 'Erro interno do servidor' 
  }); 
}); 

app.listen(port, () => {
    console.log(`Servidor iniciado na porta ${port}`);
})