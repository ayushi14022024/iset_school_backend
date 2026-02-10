'use strict';
const server = require('./src/server');
const log = require('./src/helpers/logger').getAppLevelInstance();
require('dotenv').config();


/* START PROCESS UNHANDLED METHODS */

process.on('unhandledRejection', (reason, p) => {
	log.error('Unhandled Rejection at:', p, 'reason:', reason);
	log.error(`API server exiting due to unhandledRejection...`);
	process.exit(1);
});
process.on('uncaughtException', (err) => {
	log.error('Uncaught Exception:', err);
	log.error(`API server exiting due to uncaughtException...`);
	process.exit(1);
});

const appServer = new server();			/* START THE SERVER */
appServer.start();						