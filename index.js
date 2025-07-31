const express = require('express');
const app = express();
const PORT = 3000;
const productRoute = require('./routes/productRoute');

app.use(express.json());
app.use('/api/v1', productRoute);

app.listen(PORT, () => {

          console.log(`🚀 Server is running at http://localhost:${PORT}`);

});