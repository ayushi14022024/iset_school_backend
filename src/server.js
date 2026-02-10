'use strict';
const express = require('express');
const bodyParser = require('body-parser');
const http = require('http');
const cors = require('cors');
const dotenv = require('dotenv').config()
const helmet = require('helmet');
const passport = require('passport');
const compression = require('compression');
const mongoSanitize = require('express-mongo-sanitize');
const connectDatabase = require('./utils/db-connection/mongo-connection');
const log = require('./helpers/logger').getAppLevelInstance();
const passportService = require('./helpers/passport');
const routeService = require('./routes');
// const expressBusboy = require("express-busboy");
const port = process.env.NODE_APP_PORT;

class Server {                                         /** LOAD SERVER EXPRESS SERVER **/
    constructor() {
        this._app = express();
        // expressBusboy.extend(this._app)   //Intializing Express Function
        this._initializeApp();
        this._server = new http.createServer(this._app);
    }
    _initializeApp() {
        this._loadCors();
        this._loadBodyParser();
        this._loadCompression();
        this._loadMongoSanitize();
        this._loadHelmet();
        this._loadDatabaseConnection();
        this._loadPassPort();
        this._loadStaticFiles();
    }
    _loadCors() {
        let corsOption = { origin: '*',
    // allowedHeaders:["Access-Control-Allow-Origin","Origin"]
};               //setting up the cors policy
        this._app.use(cors(corsOption));
    }
    _loadBodyParser() {
        this._app.use(                                 //Handling Body Parser for parsing Incoming Data request
            bodyParser.json({
                verify: function(req, res, buf) {
                    let url = req.originalUrl;         //eslint-disable-line
                    if (url.startsWith('/api/v1/stripe/webhook')) {
                        req.rawBody = buf.toString();
                    }
                },
            })
        );
        this._app.use(bodyParser.json());
        // this._app.use(bodyParser.urlencoded({ limit: '5000000mb', extended: true }));
    }
    _loadCompression() {
        this._app.use(compression());                    //compress the outgoing response
    }
    _loadStaticFiles() {
        this._app.use(express.static('public'));         //Handling Static files with Express
        // this._app.use(express.json());  
    }
    _loadHelmet() {
        this._app.use(helmet());                         //set HTTP response headers
    }
    _loadMongoSanitize() {
        this._app.use(mongoSanitize());                  //sanitize mongodb query
    }
    _loadDatabaseConnection() {                          //Connect to mongodb
        connectDatabase();
    }
    _loadPassPort() {                                    //initialize passport and invoke passport jwt token authentication function
        passport.initialize();
        passportService();
    }
    _loadRoutes() {                                     //load Route services
        routeService(this._app);
    }
    async start() {     
        try {
            await Promise.resolve();                    //Start Express Server
            this._loadRoutes();
            return await new Promise((resolve, reject) => {
                this._server.listen(port, (err) => {
                    if (err) {
                        reject(err);
                    } else {
                        resolve();
                    }
                });
                this._server.on('error', (this._onError = this._onError.bind(this)));
                this._server.on('listening',(this._onListening = this._onListening.bind(this))); });
        } catch (error_2) {
            this._onError(error_2);
            return await Promise.reject(error_2);
        }
    }
    _onError(error) {
        log.error('failed to start API server with error::', error);
    }
    _onListening() {
        const addressInfo = this._server.address();
        log.info(`API server listening on Address: ${addressInfo.address} and port : ${addressInfo.port}`);
    }
}

module.exports = Server;