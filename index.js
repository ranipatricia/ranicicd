const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Halo dari server Express!');
});

app.get('/api/data', (req, res) => {
    res.json({ message: 'Ini adalah data dari API'});
});

app.listen(PORT, () => {
    console.log(`server berjalan di http://localhost:${PORT}`);
});