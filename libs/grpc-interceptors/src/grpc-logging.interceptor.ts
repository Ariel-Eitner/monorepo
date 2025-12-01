import { CallHandler, ExecutionContext, Injectable, NestInterceptor, Logger } from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class GrpcLoggingInterceptor implements NestInterceptor {
	intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
		const rpcMethod = context.getHandler().name;
		const rpcClass = context.getClass().name;

		const start = Date.now();

		return next.handle().pipe(
			tap((response) => {
				const end = Date.now();
				const duration = end - start;

				const bytes = response ? Buffer.byteLength(JSON.stringify(response)) : 0;

				const sizeFormatted = this.formatBytes(bytes);

				const ts = new Date().toISOString().replace('T', ' ').split('.')[0];
				const durationFormatted = this.formatDuration(duration);

				Logger.log(
					`📡 [🇦🇷 ${ts}] gRPC ${rpcClass}.${rpcMethod} → response ${sizeFormatted} - ${duration}ms (${durationFormatted})`,
					'gRPC',
				);
			}),
		);
	}

	private formatBytes(bytes: number): string {
		if (bytes === 0) return '0 B';
		const units = ['B', 'KB', 'MB', 'GB'];
		const i = Math.floor(Math.log(bytes) / Math.log(1024));
		const val = (bytes / Math.pow(1024, i)).toFixed(2);
		return `${val} ${units[i]}`;
	}

	private formatDuration(ms: number): string {
		if (ms < 1000) return `${(ms / 1000).toFixed(2)} s`;

		const seconds = ms / 1000;
		if (seconds < 60) return `${seconds.toFixed(2)} s`;

		const minutes = seconds / 60;
		if (minutes < 60) return `${minutes.toFixed(2)} m`;

		return `${(minutes / 60).toFixed(2)} h`;
	}
}
