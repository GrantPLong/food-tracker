const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.post('/save-log', (req, res) => {
    const { log } = req.body;
    const csv = `${log.date},${log.name},${log.calories},${log.protein},${log.carbs},${log.fat},${log.satFat},${log.fiber},${log.sodium},${log.cholesterol},${log.carbon},${log.mealType}`;
    
    fs.appendFileSync('food-logs.csv', csv + '\n');
    res.json({ success: true });
});

app.listen(3000, () => console.log('Server running on port 3000'));