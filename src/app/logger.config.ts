import { NgxLoggerLevel } from 'ngx-logger';

export const environment = {
  production: false, 
  logger: {
    level: NgxLoggerLevel.DEBUG,
    serverLogLevel: NgxLoggerLevel.ERROR,
    disableConsoleLogging: false,
    serverLoggingUrl: 'localhost:4200/api/logs' 
  }
};