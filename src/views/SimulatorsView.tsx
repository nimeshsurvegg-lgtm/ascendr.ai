import React, { useState } from 'react';
import { useStudent } from '../context/StudentContext';
import {
  Cpu,
  Database,
  Network,
  Play,
  RotateCcw,
  Sparkles,
  Layers,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

export const SimulatorsView: React.FC = () => {
  const { celebrate } = useStudent();
  const [activeSim, setActiveSim] = useState<'os_cpu' | 'db_btree' | 'net_tcp'>('os_cpu');

  // OS State
  const [quantum, setQuantum] = useState<number>(2);
  const [processes, setProcesses] = useState([
    { id: 'P1', name: 'Web Server Worker', burstTime: 6, remainingTime: 6, priority: 2 },
    { id: 'P2', name: 'DB Flush Daemon', burstTime: 4, remainingTime: 4, priority: 1 },
    { id: 'P3', name: 'Redis Cache Sync', burstTime: 8, remainingTime: 8, priority: 3 },
    { id: 'P4', name: 'Analytics Cron', burstTime: 3, remainingTime: 3, priority: 2 }
  ]);
  const [cpuTimeline, setCpuTimeline] = useState<string[]>([]);
  const [activeProcess, setActiveProcess] = useState<string | null>(null);

  // DB State
  const [searchKey, setSearchKey] = useState<number>(42);
  const [searchMode, setSearchMode] = useState<'seek' | 'scan'>('seek');
  const [dbResult, setDbResult] = useState<any | null>(null);

  // Network State
  const [tcpStep, setTcpStep] = useState<number>(0);

  // OS Simulation Logic
  const handleRunCpuStep = () => {
    const remainingList = processes.filter(p => p.remainingTime > 0);
    if (remainingList.length === 0) {
      celebrate('Process scheduling complete! Turnaround calculated.');
      return;
    }

    const current = remainingList[0];
    const executeAmount = Math.min(quantum, current.remainingTime);
    const updatedRemaining = current.remainingTime - executeAmount;

    setCpuTimeline(tl => [...tl, `${current.id} (${executeAmount}ms)`]);
    setActiveProcess(current.id);

    const updatedCurrent = { ...current, remainingTime: updatedRemaining };
    const rest = remainingList.slice(1);
    setProcesses([...rest, updatedCurrent]);
  };

  const handleResetCpu = () => {
    setProcesses([
      { id: 'P1', name: 'Web Server Worker', burstTime: 6, remainingTime: 6, priority: 2 },
      { id: 'P2', name: 'DB Flush Daemon', burstTime: 4, remainingTime: 4, priority: 1 },
      { id: 'P3', name: 'Redis Cache Sync', burstTime: 8, remainingTime: 8, priority: 3 },
      { id: 'P4', name: 'Analytics Cron', burstTime: 3, remainingTime: 3, priority: 2 }
    ]);
    setCpuTimeline([]);
    setActiveProcess(null);
  };

  // DB Simulation Logic
  const handleExecuteDbSearch = () => {
    if (searchMode === 'seek') {
      setDbResult({
        strategy: 'B-Tree Index Seek on (user_id)',
        nodesTraversed: ['Root Page #101 (Keys: 20, 50)', 'Branch Page #204 (Keys: 35, 45)', 'Leaf Page #312 (Row Pointers)'],
        pagesInspected: 3,
        rowsExamined: 1,
        executionTimeMs: 0.42,
        filesortPerformed: false,
        status: 'Optimal Seek'
      });
      celebrate('B-Tree Seek executed in 0.42ms with zero filesort!');
    } else {
      setDbResult({
        strategy: 'Sequential Full Table Scan',
        nodesTraversed: ['Scanned 1,250,000 disk pages linearly sequentially'],
        pagesInspected: 1250000,
        rowsExamined: 5000000,
        executionTimeMs: 148.6,
        filesortPerformed: true,
        status: 'Severe IO Thrashing (350x slower)'
      });
    }
  };

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/30">
              <Cpu className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold text-white tracking-tight font-mono">
              Ascendr Core CS Visual Simulators
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Bridge academic theory to real systems. Tweak inputs and observe memory, queues, B-Trees, and packets in real time.
          </p>
        </div>

        {/* Simulator Switcher Tabs */}
        <div className="flex items-center gap-1.5 bg-[#0d1117] p-1.5 rounded-2xl border border-slate-800">
          <button
            onClick={() => setActiveSim('os_cpu')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
              activeSim === 'os_cpu' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            OS CPU Scheduling
          </button>
          <button
            onClick={() => setActiveSim('db_btree')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
              activeSim === 'db_btree' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            DB B-Tree Indexing
          </button>
          <button
            onClick={() => setActiveSim('net_tcp')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
              activeSim === 'net_tcp' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            TCP / HTTP Handshake
          </button>
        </div>
      </div>

      {/* Simulator 1: Operating System CPU Round-Robin */}
      {activeSim === 'os_cpu' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Control Panel */}
          <div className="bootdev-card p-6 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 font-mono">
              Round-Robin Parameters
            </h3>

            <div>
              <label className="text-xs text-slate-400 block mb-1 font-mono">Time Quantum (ms)</label>
              <div className="flex items-center gap-2">
                {[1, 2, 4, 8].map(q => (
                  <button
                    key={q}
                    onClick={() => setQuantum(q)}
                    className={`flex-1 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                      quantum === q
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'bg-[#090d16] text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    {q}ms
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <button
                onClick={handleRunCpuStep}
                className="rpg-btn w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold shadow-md shadow-emerald-500/20 flex items-center justify-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Dispatch 1 Quantum ({quantum}ms)
              </button>

              <button
                onClick={handleResetCpu}
                className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl border border-slate-700 transition-colors flex items-center justify-center gap-1.5 font-mono"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Scheduler
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-[#090d16] border border-slate-800 text-xs space-y-1 font-mono">
              <span className="text-slate-400 block text-[11px]">CPU Status:</span>
              <div className="text-sm font-bold text-emerald-400">
                {activeProcess ? `Executing ${activeProcess}` : 'CPU Idle / Ready'}
              </div>
              <div className="text-[11px] text-slate-500">Context Switches: {cpuTimeline.length}</div>
            </div>
          </div>

          {/* Queue & Execution Gantt Chart */}
          <div className="lg:col-span-2 bootdev-card p-6 space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
              Ready Queue & Process Control Blocks (PCB)
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {processes.map(p => {
                const isRunning = activeProcess === p.id;
                const isDone = p.remainingTime === 0;

                return (
                  <div
                    key={p.id}
                    className={`p-3.5 rounded-xl border transition-all ${
                      isRunning
                        ? 'bg-indigo-950/40 border-indigo-500 ring-2 ring-indigo-500/30'
                        : isDone
                        ? 'bg-slate-900/40 border-slate-800 opacity-50'
                        : 'bg-[#090d16] border-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-xs mb-1">
                      <span className="font-bold text-white">{p.id}</span>
                      <span className={`text-[10px] ${isDone ? 'text-emerald-400' : 'text-slate-400'}`}>
                        {isDone ? 'DONE' : `${p.remainingTime}ms`}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 truncate">{p.name}</div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div
                        className="bg-emerald-400 h-full rounded-full transition-all"
                        style={{ width: `${((p.burstTime - p.remainingTime) / p.burstTime) * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Timeline View */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-mono font-bold uppercase text-slate-400 block">
                Live Gantt Execution Timeline:
              </span>
              <div className="p-4 rounded-xl bg-[#090d16] border border-slate-800 min-h-[64px] flex items-center gap-1.5 overflow-x-auto">
                {cpuTimeline.length === 0 ? (
                  <span className="text-xs font-mono text-slate-500">
                    Click "Dispatch 1 Quantum" to begin executing processes.
                  </span>
                ) : (
                  cpuTimeline.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-xs whitespace-nowrap"
                    >
                      {item}
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Simulator 2: Database B-Tree Indexing */}
      {activeSim === 'db_btree' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bootdev-card p-6 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 font-mono">
              Query Execution Strategy
            </h3>

            <div className="space-y-2">
              <label className="text-xs text-slate-400 block font-mono">Index Optimization Mode</label>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSearchMode('seek')}
                  className={`flex-1 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                    searchMode === 'seek'
                      ? 'bg-emerald-600 text-slate-950 shadow-md'
                      : 'bg-[#090d16] text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  B-Tree Seek (Indexed)
                </button>
                <button
                  onClick={() => setSearchMode('scan')}
                  className={`flex-1 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                    searchMode === 'scan'
                      ? 'bg-rose-600 text-white shadow-md'
                      : 'bg-[#090d16] text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  Full Table Scan
                </button>
              </div>
            </div>

            <button
              onClick={handleExecuteDbSearch}
              className="rpg-btn w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md shadow-indigo-600/30 flex items-center justify-center gap-1.5"
            >
              <Database className="w-3.5 h-3.5" />
              Execute EXPLAIN ANALYZE
            </button>
          </div>

          <div className="lg:col-span-2 bootdev-card p-6 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
              Database Page Buffer & Disk IO Inspector
            </h3>

            {dbResult ? (
              <div className="space-y-4 text-xs font-mono">
                <div className="p-4 rounded-xl bg-[#090d16] border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{dbResult.strategy}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      searchMode === 'seek' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-300'
                    }`}>
                      {dbResult.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2 text-[11px] text-slate-400">
                    <div>Pages Read: <strong className="text-white">{dbResult.pagesInspected.toLocaleString()}</strong></div>
                    <div>Rows Examined: <strong className="text-white">{dbResult.rowsExamined.toLocaleString()}</strong></div>
                    <div>Execution Latency: <strong className={searchMode === 'seek' ? 'text-emerald-400' : 'text-rose-400'}>{dbResult.executionTimeMs}ms</strong></div>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-400 text-[11px] uppercase block">Traversal Sequence:</span>
                  {dbResult.nodesTraversed.map((n: string, i: number) => (
                    <div key={i} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 flex items-center gap-2">
                      <span className="text-indigo-400 font-bold">↳ Step {i + 1}:</span>
                      <span>{n}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-xs font-mono text-slate-500">
                Choose an optimization mode and click "Execute EXPLAIN ANALYZE" to inspect B-Tree root/branch page traversal.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Simulator 3: TCP Handshake */}
      {activeSim === 'net_tcp' && (
        <div className="bootdev-card p-6 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="text-xs font-mono font-bold uppercase text-white">
              TCP 3-Way Handshake & Socket Lifecycle State Machine
            </h3>
            <button
              onClick={() => setTcpStep((tcpStep + 1) % 4)}
              className="rpg-btn px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md font-mono"
            >
              Step Packet ({tcpStep}/3)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            <div className={`p-4 rounded-xl border ${tcpStep >= 1 ? 'bg-indigo-950/30 border-indigo-500 text-indigo-300' : 'bg-[#090d16] border-slate-800 text-slate-500'}`}>
              <div className="font-bold text-sm mb-1">1. SYN (Client → Server)</div>
              <p className="text-[11px] font-sans text-slate-400">Client sets SYN flag, chooses initial sequence number ISN=1000.</p>
            </div>

            <div className={`p-4 rounded-xl border ${tcpStep >= 2 ? 'bg-indigo-950/30 border-indigo-500 text-indigo-300' : 'bg-[#090d16] border-slate-800 text-slate-500'}`}>
              <div className="font-bold text-sm mb-1">2. SYN-ACK (Server → Client)</div>
              <p className="text-[11px] font-sans text-slate-400">Server acknowledges client ISN+1=1001, sends its own ISN=5000.</p>
            </div>

            <div className={`p-4 rounded-xl border ${tcpStep >= 3 ? 'bg-emerald-950/30 border-emerald-500 text-emerald-300' : 'bg-[#090d16] border-slate-800 text-slate-500'}`}>
              <div className="font-bold text-sm mb-1">3. ACK (ESTABLISHED)</div>
              <p className="text-[11px] font-sans text-slate-400">Client acknowledges Server ISN+1=5001. Full-duplex connection ready.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
