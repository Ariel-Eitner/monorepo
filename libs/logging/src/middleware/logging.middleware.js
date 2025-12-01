"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoggingMiddleware = void 0;
const common_1 = require("@nestjs/common");
const morgan_1 = __importDefault(require("morgan"));
const date_fns_tz_1 = require("date-fns-tz");
const locale_1 = require("date-fns/locale");
const colorette_1 = require("colorette");
let LoggingMiddleware = class LoggingMiddleware {
    constructor() {
        morgan_1.default.token('pretty-bytes', (_req, res) => {
            const len = res.getHeader('content-length');
            if (!len)
                return '0 B';
            const bytes = parseInt(len, 10);
            if (bytes < 1024)
                return `${bytes} B`;
            if (bytes < 1024 * 1024)
                return `${(bytes / 1024).toFixed(2)} KB`;
            if (bytes < 1024 * 1024 * 1024)
                return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
            return `${(bytes / 1024 / 1024 / 1024).toFixed(2)} GB`;
        });
        morgan_1.default.token('date-local', () => {
            const now = new Date();
            const argTime = (0, date_fns_tz_1.toZonedTime)(now, 'America/Argentina/Buenos_Aires');
            return `🇦🇷 ${(0, date_fns_tz_1.format)(argTime, 'yyyy-MM-dd HH:mm:ss', { locale: locale_1.es })}`;
        });
        morgan_1.default.token('status-colored', (_req, res) => {
            const status = res.statusCode;
            if (status >= 500)
                return (0, colorette_1.red)(String(status));
            if (status >= 400)
                return (0, colorette_1.yellow)(String(status));
            if (status >= 300)
                return (0, colorette_1.cyan)(String(status));
            return (0, colorette_1.green)(String(status));
        });
        morgan_1.default.token('pretty-time', (_req, res) => {
            const ms = res._responseTime;
            if (!ms)
                return '0 ms';
            const sec = ms / 1000;
            const min = sec / 60;
            const hour = min / 60;
            if (hour >= 1)
                return `${Math.floor(hour)}h ${Math.floor(min % 60)}m ${Math.floor(sec % 60)}s`;
            if (min >= 1)
                return `${Math.floor(min)}m ${Math.floor(sec % 60)}s`;
            if (sec >= 1)
                return `${sec.toFixed(2)}s`;
            return `${ms.toFixed(0)}ms`;
        });
        const customFormat = (0, colorette_1.gray)('[:date-local] ') +
            ':status-colored :method :url ' +
            (0, colorette_1.gray)('(:pretty-bytes) - :pretty-time | IP: :remote-addr | Agent: :user-agent');
        this.morganMiddleware = (0, morgan_1.default)(customFormat);
    }
    use(req, res, next) {
        const start = process.hrtime.bigint();
        res.on('finish', () => {
            const end = process.hrtime.bigint();
            const diffMs = Number(end - start) / 1_000_000;
            res._responseTime = diffMs;
        });
        this.morganMiddleware(req, res, next);
    }
};
exports.LoggingMiddleware = LoggingMiddleware;
exports.LoggingMiddleware = LoggingMiddleware = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], LoggingMiddleware);
//# sourceMappingURL=logging.middleware.js.map