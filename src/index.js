const express = require('express');
const appRoutes = require('./routes');
const { ServerConfig, Logger } = require('./config');
const app = express();

const port = ServerConfig.PORT;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', appRoutes)

app.listen(port, () => {
    Logger.info('Server started on port ' + port, {
        port: port,
        status: 'success'
    });
})