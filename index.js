const express = require('express');
const app = express();
const PORT = 3000;
const path = require('path');

const productRoute = require('./routes/productRoute');
const webRoutes = require('./routes/webRoutes');

const swaggerUi = require('swagger-ui-express')
const swaggerspec = require('./config/swagger');

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.json());
app.use('/api', productRoute)
app.use('/', webRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerspec));


app.listen(PORT, () => {

          console.log(`🚀 Server is running at http://localhost:${PORT}`);

});