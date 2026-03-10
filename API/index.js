import express from 'express';
import cors from 'cors';

const app = express();
const port = 3000;

// Habilita o CORS para o Front-end conseguir acessar a API
app.use(cors());
// Habilita o parsing de JSON no corpo da requisição
app.use(express.json());

app.get('/health', (req, res) => {
  res.send('API IMC está funcionando!');
});

// FUNÇÃO CORRIGIDA: Peso dividido pela altura ao quadrado
function calculateImc(height, weight) {
  if (height <= 0) return 0;
  return weight / (height * height); 
}

function translateImc(imc) {
  if (imc < 18.5) return "Magreza";
  if (imc < 24.9) return "Normal";
  if (imc < 29.9) return "Sobrepeso";
  return "Obesidade"; 
}

app.get("/api/table", (req, res) => {
  const tbImc = {
    0: "Magreza",
    18.5: "Normal",
    24.9: "Sobrepeso",
    29.9: "Obesidade",
  };
  res.json(tbImc);
});

// Rota POST para calcular
app.post("/api/calculate", (req, res) => {
  const { height, weight } = req.body; 
  
  const imc = calculateImc(height, weight);
  const imcDescription = translateImc(imc);

  const personWithIMC = {
    height,
    weight,
    imc: imc,
    imcDescription: imcDescription
  };

  res.json(personWithIMC); // Envia o objeto como JSON
});

app.listen(port, () => {
  console.log(`API rodando em http://localhost:${port}`);
});