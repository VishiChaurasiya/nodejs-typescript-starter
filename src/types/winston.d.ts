declare module 'winston' {
  export interface Logger {
    info(message: string, meta?: any): void;
    error(message: string, meta?: any): void;
    warn(message: string, meta?: any): void;
    debug(message: string, meta?: any): void;
    add(transport: any): Logger;
  }

  export interface LoggerOptions {
    level?: string;
    format?: any;
    defaultMeta?: any;
    transports?: any[];
  }

  export function createLogger(options: LoggerOptions): Logger;

  export const format: {
    combine(...formats: any[]): any;
    timestamp(options?: any): any;
    errors(options?: any): any;
    splat(): any;
    json(): any;
    colorize(): any;
    simple(): any;
  };

  export const transports: {
    File: new (options: any) => any;
    Console: new (options: any) => any;
  };
}
