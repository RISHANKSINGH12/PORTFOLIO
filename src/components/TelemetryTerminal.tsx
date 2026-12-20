import { Pause, Play } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { HERO_METRICS } from '../data/portfolioData';
import { useMagneticHandlers } from '../hooks/useMotionEffects';

interface LogEntry {
  id: number;
  time: string;
  message: string;
}

const INITIAL_LOGS: LogEntry[] = [
  { id: 1, time: '01:39:10', message: 'kafka-vital-ingest · lag=0ms · 1,420 msg/s' },
  { id: 2, time: '01:39:11', message: 'digi-secure-aes-gcm · 200 · auth=MFA+OAuth2' },
  { id: 3, time: '01:39:12', message: 'cloud-sentinel-aiops · anomalies=0 · cpu=18.4%' },
  { id: 4, time: '01:39:13', message: 'redis-cluster-cache · hit_ratio=99.4%' },
];

const LOG_TEMPLATES: Array<(cpu: string, lat: string, rps: string) => string> = [
  (_cpu, _lat, rps) => `kafka-vital-ingest · lag=0ms · ${rps} msg/s`,
  (_cpu, lat) => `digi-secure-aes-gcm · 200 · p99=${lat}ms`,
  (cpu) => `cloud-sentinel-aiops · anomalies=0 · cpu=${cpu}%`,
  () => 'redis-cluster-cache · hit_ratio=99.4% · mem=42%',
  (_cpu, lat) => `aws-alb-ap-south-1 · healthy=4/4 · lat=${lat}ms`,
  (_cpu, _lat, rps) => `edge-cloud-sync · batch_ok · throughput=${rps}/s`,
];

function formatCurrentTime(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

export function TelemetryTerminal() {
  const [cpu, setCpu] = useState('18.4%');
  const [latency, setLatency] = useState('11.2ms');
  const [rps, setRps] = useState('1,420');
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const [isHoverStreaming, setIsHoverStreaming] = useState(false);
  const [isPinnedStreaming, setIsPinnedStreaming] = useState(false);

  const tickRef = useRef(0);
  const magnetic = useMagneticHandlers(6, 5);

  const isStreaming = isHoverStreaming || isPinnedStreaming;

  const pushTick = useCallback(() => {
    tickRef.current += 1;
    const t = tickRef.current;
    const cpuVal = (16.5 + Math.sin(t * 0.8) * 3.8 + Math.random() * 1.4).toFixed(1);
    const latVal = (9.8 + Math.cos(t * 0.6) * 2.1 + Math.random() * 0.9).toFixed(1);
    const rpsNum = Math.round(1380 + Math.sin(t * 0.5) * 95 + Math.random() * 45);
    const rpsFormatted = rpsNum.toLocaleString('en-US');

    setCpu(`${cpuVal}%`);
    setLatency(`${latVal}ms`);
    setRps(rpsFormatted);

    const nextMessage = LOG_TEMPLATES[t % LOG_TEMPLATES.length](cpuVal, latVal, rpsFormatted);
    const entry: LogEntry = {
      id: Date.now() + t,
      time: formatCurrentTime(),
      message: nextMessage,
    };

    setLogs((prev) => [...prev.slice(-3), entry]);
  }, []);

  useEffect(() => {
    if (!isStreaming) return;
    pushTick();
    const interval = window.setInterval(pushTick, 520);
    return () => window.clearInterval(interval);
  }, [isStreaming, pushTick]);

  return (
    <div
      id="hero-terminal"
      aria-label="Interactive cloud telemetry simulator"
      onMouseEnter={() => setIsHoverStreaming(true)}
      onMouseLeave={() => setIsHoverStreaming(false)}
      onFocus={() => setIsHoverStreaming(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsHoverStreaming(false);
        }
      }}
      onMouseMove={magnetic.onMouseMove}
      onMouseOut={magnetic.onMouseLeave}
      className="magnetic-card rounded-lg bg-light-inverse-surface text-light-inverse-on-surface border border-dark-outline-variant overflow-hidden flex flex-col h-full justify-between"
    >
      {/* Terminal Chrome Header */}
      <div className="px-4 py-2.5 bg-dark-surface-container border-b border-dark-outline-variant flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-light-secondary shrink-0" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-light-inverse-primary shrink-0" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-dark-outline-variant shrink-0" aria-hidden="true" />
          <span className="font-mono text-mono-sm text-light-inverse-on-surface/85 ml-1 truncate">
            rishank@cloud-monitor:~
          </span>
        </div>
        <button
          type="button"
          onClick={() => setIsPinnedStreaming((prev) => !prev)}
          aria-pressed={isPinnedStreaming}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-dark-surface-container-high border border-dark-outline-variant font-mono text-[11px] text-light-inverse-primary hover:border-light-inverse-primary transition-colors whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-inverse-primary"
        >
          {isStreaming ? (
            <>
              <Pause className="w-3 h-3 text-dark-secondary" aria-hidden="true" />
              <span>{isPinnedStreaming ? 'Streaming' : 'Live'}</span>
            </>
          ) : (
            <>
              <Play className="w-3 h-3 text-light-inverse-primary" aria-hidden="true" />
              <span>Stream</span>
            </>
          )}
        </button>
      </div>

      {/* Live Metrics Strip */}
      <div className="grid grid-cols-3 gap-px bg-dark-outline-variant border-b border-dark-outline-variant">
        <div className="bg-light-inverse-surface px-4 py-3 flex flex-col">
          <span className="font-mono text-[11px] text-light-inverse-primary/85 tracking-wide">
            CPU Load
          </span>
          <span className="font-mono text-title-md text-light-inverse-on-surface tabular-nums mt-0.5">
            {cpu}
          </span>
        </div>
        <div className="bg-light-inverse-surface px-4 py-3 flex flex-col">
          <span className="font-mono text-[11px] text-light-inverse-primary/85 tracking-wide">
            P99 Latency
          </span>
          <span className="font-mono text-title-md text-light-inverse-on-surface tabular-nums mt-0.5">
            {latency}
          </span>
        </div>
        <div className="bg-light-inverse-surface px-4 py-3 flex flex-col">
          <span className="font-mono text-[11px] text-light-inverse-primary/85 tracking-wide">
            Kafka / sec
          </span>
          <span className="font-mono text-title-md text-light-inverse-on-surface tabular-nums mt-0.5">
            {rps}
          </span>
        </div>
      </div>

      {/* Terminal Log Output */}
      <div className="p-4 sm:p-5 flex flex-col gap-2 font-mono text-[12px] leading-relaxed min-h-[180px] flex-1 justify-between">
        <div className="flex flex-col gap-2">
          <div className="text-light-inverse-primary truncate">
            <span>$</span> <span>watch -n 0.5 cloud-sentinel --cluster=prod-ap-south</span>
          </div>
          <div className="flex flex-col gap-1.5 text-light-inverse-on-surface/90 tabular-nums">
            {logs.map((line) => (
              <div key={line.id} className="truncate">
                <span className="text-light-inverse-primary">[{line.time}]</span>{' '}
                <span className="text-dark-secondary font-bold">OK</span>{' '}
                <span>{line.message}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-1.5 pt-2 text-light-inverse-primary">
          <span>&gt;</span>
          <span className="opacity-80 truncate">
            {isStreaming
              ? 'streaming simulated cluster telemetry...'
              : 'hover or click stream for live telemetry'}
          </span>
          <span
            className="inline-block w-2 h-3.5 bg-light-secondary terminal-cursor shrink-0"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Compact Profile Metrics Footer */}
      <div className="px-4 sm:px-5 py-3.5 bg-dark-surface-container border-t border-dark-outline-variant grid grid-cols-3 gap-4">
        {HERO_METRICS.map((metric) => (
          <div key={metric.label}>
            <p
              className={`font-headline text-xl font-bold tabular-nums leading-tight ${
                metric.highlight ? 'text-light-inverse-primary' : 'text-light-inverse-on-surface'
              }`}
            >
              {metric.value}
            </p>
            <p className="font-mono text-[11px] text-light-inverse-on-surface/75 mt-0.5 truncate">
              {metric.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
