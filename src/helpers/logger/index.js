'use strict';
const bunyan = require('bunyan');

/** SERVICE FOR HANDLING APP LOGGING **/

const logger = bunyan.createLogger({            /**  Logger instance **/
    name: 'ISET_SCHOOL',
    streams: [{
        level: 'trace',
        stream: process.stdout
    }]
});
class Logger {
    constructor(componentName) {
        this._componentName = componentName;
    }
    getChildLogger() {
        return logger.child({component: this._componentName });
    }
    static getAppLevelInstance(loggerName) {
        return !loggerName ? logger : new Logger(loggerName).getChildLogger();
    }
}

module.exports = Logger;