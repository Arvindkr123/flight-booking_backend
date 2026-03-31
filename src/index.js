const express = require('express');
const appRoutes = require('./routes');
const { ServerConfig, Logger } = require('./config');
const app = express();

const port = ServerConfig.PORT;

app.use('/api', appRoutes)

app.listen(port, () => {
    Logger.info('Server started', {
        port: port,
        status: 'success'
    });
})