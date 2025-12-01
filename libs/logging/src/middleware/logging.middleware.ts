import { Injectable, NestMiddleware } from '@nestjs/common';
import morgan from 'morgan';
import { Request, Response, NextFunction } from 'express';
import { format, toZonedTime } from 'date-fns-tz';
import { es } from 'date-fns/locale';
import { red, yellow, green, cyan, gray } from 'colorette';

@Injectable()
export class LoggingMiddleware implements NestMiddleware {
	private morganMiddleware: any;

	constructor() {
		morgan.token('pretty-bytes', (_req: Request, res: Response) => {
			const len = res.getHeader('content-length');
			if (!len) return '0 B';
			const bytes = parseInt(len as string, 10);
			if (bytes < 1024) return `${bytes} B`;
			if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
			if (bytes < 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
			return `${(bytes / 1024 / 1024 / 1024).toFixed(2)} GB`;
		});

		morgan.token('date-local', () => {
			const now = new Date();
			const argTime = toZonedTime(now, 'America/Argentina/Buenos_Aires');
			return `🇦🇷 ${format(argTime, 'yyyy-MM-dd HH:mm:ss', { locale: es })}`;
		});

		morgan.token('status-colored', (_req: Request, res: Response) => {
			const status = res.statusCode;
			if (status >= 500) return red(String(status));
			if (status >= 400) return yellow(String(status));
			if (status >= 300) return cyan(String(status));
			return green(String(status));
		});

		morgan.token('pretty-time', (_req: Request, res: Response) => {
			const ms = (res as any)._responseTime as number;
			if (!ms) return '0 ms';

			const sec = ms / 1000;
			const min = sec / 60;
			const hour = min / 60;

			if (hour >= 1) return `${Math.floor(hour)}h ${Math.floor(min % 60)}m ${Math.floor(sec % 60)}s`;
			if (min >= 1) return `${Math.floor(min)}m ${Math.floor(sec % 60)}s`;
			if (sec >= 1) return `${sec.toFixed(2)}s`;
			return `${ms.toFixed(0)}ms`;
		});

		const customFormat =
			gray('[:date-local] ') +
			':status-colored :method :url ' +
			gray('(:pretty-bytes) - :pretty-time | IP: :remote-addr | Agent: :user-agent');

		this.morganMiddleware = morgan(customFormat);
	}

	use(req: Request, res: Response, next: NextFunction): void {
		const start = process.hrtime.bigint();
		res.on('finish', () => {
			const end = process.hrtime.bigint();
			const diffMs = Number(end - start) / 1_000_000;
			(res as any)._responseTime = diffMs;
		});
		this.morganMiddleware(req, res, next);
	}
}
