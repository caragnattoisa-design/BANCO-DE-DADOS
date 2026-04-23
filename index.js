import express from 'express';
import morgan from 'morgan';
import projectRoutes from './routes/projectRouts.js';

const app = express();

app.use(express.json()); //Para o express lidar com json
app.use(morgan ('dev'));

app.use('/api/v1/projects', projectRoutes);

const port = 3030;

app.get('/health', (req, res) => {
    res.json({status: "OK"})
})

app.listen(port, () => {
    console.log(`Servidor iniciado na porta ${port}`);
})