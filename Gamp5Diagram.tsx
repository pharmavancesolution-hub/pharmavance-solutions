import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface LifecycleNode {
  id: string;
  phase: 'left' | 'bottom' | 'right';
  code: string;
  title: string;
  to: string;
  role: string;
  output: string;
}

const NODES: LifecycleNode[] = [
  {
    id: 'vp',
    phase: 'left',
    code: '01',
    title: 'Validation Plan (VP)',
    to: '/services/csv/validation-plan',
    role: 'Defines scope, GAMP 5 software category, roles, risk-based strategy, and acceptance criteria.',
    output: 'Approved Validation Plan & deliverables roadmap.',
  },
  {
    id: 'urs',
    phase: 'left',
    code: '02',
    title: 'User Requirements (URS)',
    to: '/services/csv/urs',
    role: 'Captures testable intended-use, process, security, audit-trail, and ALCOA+ requirements.',
    output: 'Uniquely indexed URS baseline.',
  },
  {
    id: 'ra',
    phase: 'left',
    code: '03',
    title: 'Risk & Functional Risk Assessment',
    to: '/services/csv/functional-risk-assessment',
    role: 'Evaluates patient safety, product quality, and data-integrity failure modes to scale testing.',
    output: 'System RA & requirement-level FRA/FMEA.',
  },
  {
    id: 'config',
    phase: 'bottom',
    code: '04',
    title: 'FS / CS / Supplier Leverage',
    to: '/services/csv/gamp-5',
    role: 'Links Functional & Configuration Specs and leverages verified supplier evidence where appropriate.',
    output: 'Specification baseline & supplier review checklist.',
  },
  {
    id: 'pq',
    phase: 'right',
    code: '05',
    title: 'IQ / OQ / PQ Verification',
    to: '/services/csv/iq-oq-pq',
    role: 'Verifies installation, configured controls, negative scenarios, and end-to-end user processes.',
    output: 'Executed scripts, objective evidence & incident logs.',
  },
  {
    id: 'rtm',
    phase: 'right',
    code: '06',
    title: 'Traceability Matrix (RTM)',
    to: '/services/csv/traceability-matrix',
    role: 'Maintains bi-directional links proving every requirement and risk mitigation was verified.',
    output: 'Complete RTM reconciliation.',
  },
  {
    id: 'vsr',
    phase: 'right',
    code: '07',
    title: 'Summary Report & Operation',
    to: '/services/csv/validation-summary-report',
    role: 'Summarizes results and transitions the system to access, backup, audit-trail, and change control.',
    output: 'Validation Summary Report & QA release package.',
  },
];

export default function Gamp5Diagram() {
  const [activeId, setActiveId] = useState<string>('urs');
  const active = NODES.find((n) => n.id === activeId) ?? NODES[0];

  const leftNodes = NODES.filter((n) => n.phase === 'left');
  const bottomNode = NODES.find((n) => n.phase === 'bottom')!;
  const rightNodes = NODES.filter((n) => n.phase === 'right');

  return (
    <div className="rounded-xl border border-[#E2E8EE] bg-[#F5F8FA] p-6 md:p-8">
      <div className="mb-6 flex flex-col justify-between gap-2 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#117F75]">
            ISPE GAMP 5 · Risk-Based V-Model Reference
          </p>
          <h3 className="mt-1 text-xl font-semibold text-[#06172D]">
            Interactive CSV Lifecycle &amp; Documentation Sequence
          </h3>
        </div>
        <p className="text-xs text-[#06172D]/60">
          Select any lifecycle stage to inspect its documentation role
        </p>
      </div>

      {/* V-Model Columns */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:items-start">
        {/* Left: Specification */}
        <div className="space-y-2.5">
          <div className="mb-2 text-xs font-medium text-[#06172D]/60">
            Specification &amp; Risk Phase
          </div>
          {leftNodes.map((node) => {
            const isSelected = node.id === activeId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveId(node.id)}
                className={`w-full rounded-lg border p-3.5 text-left transition-colors ${
                  isSelected
                    ? 'border-[#117F75] bg-[#06172D] text-white'
                    : 'border-[#E2E8EE] bg-white text-[#06172D] hover:border-[#117F75]/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isSelected ? 'text-[#55C8B4]' : 'text-[#117F75]'
                    }`}
                  >
                    {node.code}
                  </span>
                  <span className="text-sm font-semibold">{node.title}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Center: Build / Config / RTM Bridge */}
        <div className="flex flex-col justify-center space-y-4 lg:pt-10">
          <div className="hidden lg:flex items-center justify-center gap-2 text-xs font-mono text-[#06172D]/45">
            <span>← Specification</span>
            <span className="h-px flex-1 bg-[#C9AD70]/60" />
            <span>Verification →</span>
          </div>
          <button
            type="button"
            onClick={() => setActiveId(bottomNode.id)}
            className={`w-full rounded-lg border p-4 text-left transition-colors ${
              activeId === bottomNode.id
                ? 'border-[#C9AD70] bg-[#06172D] text-white'
                : 'border-[#C9AD70]/50 bg-white text-[#06172D] hover:border-[#C9AD70]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span
                className={`font-mono text-xs tabular-nums ${
                  activeId === bottomNode.id ? 'text-[#C9AD70]' : 'text-[#8A6D2F]'
                }`}
              >
                {bottomNode.code}
              </span>
              <span className="text-sm font-semibold">{bottomNode.title}</span>
            </div>
          </button>

          {/* GAMP 5 Categories Reference Summary */}
          <div className="rounded-lg border border-[#E2E8EE] bg-white p-4">
            <div className="text-xs font-semibold text-[#06172D]">
              Active GAMP 5 Software Categories
            </div>
            <ul className="mt-2 space-y-1 text-xs text-[#06172D]/75">
              <li>
                <span className="font-mono font-medium text-[#117F75]">Cat 1</span> · Infrastructure software
              </li>
              <li>
                <span className="font-mono font-medium text-[#117F75]">Cat 3</span> · Non-configured products
              </li>
              <li>
                <span className="font-mono font-medium text-[#117F75]">Cat 4</span> · Configured products
              </li>
              <li>
                <span className="font-mono font-medium text-[#117F75]">Cat 5</span> · Custom applications
              </li>
            </ul>
            <p className="mt-2 text-[11px] text-[#06172D]/55">
              Note: Category 2 (Firmware) was retired in GAMP 5.
            </p>
          </div>
        </div>

        {/* Right: Verification */}
        <div className="space-y-2.5">
          <div className="mb-2 text-xs font-medium text-[#06172D]/60">
            Verification &amp; Release Phase
          </div>
          {rightNodes.map((node) => {
            const isSelected = node.id === activeId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveId(node.id)}
                className={`w-full rounded-lg border p-3.5 text-left transition-colors ${
                  isSelected
                    ? 'border-[#117F75] bg-[#06172D] text-white'
                    : 'border-[#E2E8EE] bg-white text-[#06172D] hover:border-[#117F75]/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isSelected ? 'text-[#55C8B4]' : 'text-[#117F75]'
                    }`}
                  >
                    {node.code}
                  </span>
                  <span className="text-sm font-semibold">{node.title}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Node Detail Bar */}
      <div className="mt-5 flex flex-col justify-between gap-4 rounded-lg border border-[#E2E8EE] bg-white p-5 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <div className="text-xs font-medium text-[#117F75]">
            Stage {active.code} · {active.title}
          </div>
          <p className="mt-1 text-sm leading-relaxed text-[#06172D]/85">{active.role}</p>
          <p className="mt-1 text-xs text-[#06172D]/60">
            Primary output: {active.output}
          </p>
        </div>
        <Link
          to={active.to}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#06172D] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#117F75] whitespace-nowrap"
        >
          Open dedicated guide
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
