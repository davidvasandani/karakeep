import type { ComponentType, ReactNode } from "react";
import {
  Archive,
  Bookmark,
  FileText,
  Link2,
  List,
  Plus,
  Rss,
  Tag,
  Workflow,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { MockupCard } from "./MockupCard";

export interface RuleConditionItem {
  icon?: "link" | "rss" | "title";
  label: string;
  value?: string;
  combinator?: "OR" | "AND";
}

export interface RuleActionItem {
  icon?: "tag" | "list" | "archive";
  label: string;
  value?: string;
}

export interface RuleCardMockupProps {
  title?: string;
  subtitle?: string;
  trigger?: string;
  conditions?: readonly RuleConditionItem[];
  actions?: readonly RuleActionItem[];
  className?: string;
}

const conditionIcons: Record<
  NonNullable<RuleConditionItem["icon"]>,
  ComponentType<{ className?: string }>
> = {
  link: Link2,
  rss: Rss,
  title: FileText,
};

const actionIcons: Record<
  NonNullable<RuleActionItem["icon"]>,
  ComponentType<{ className?: string }>
> = {
  tag: Tag,
  list: List,
  archive: Archive,
};

const DEFAULT_CONDITIONS: readonly RuleConditionItem[] = [
  { icon: "link", label: "URL contains", value: "amazon.com" },
];

const DEFAULT_ACTIONS: readonly RuleActionItem[] = [
  { icon: "tag", label: "Add tag", value: "Shopping" },
  { icon: "list", label: "Add to list", value: "😍 Wishlist" },
];

function StepLabel({ children }: { children: ReactNode }) {
  return (
    <span className="text-[11px] font-bold tracking-[0.1em] text-neutral-500">
      {children}
    </span>
  );
}

function StepRow({
  icon: Icon,
  children,
}: {
  icon: ComponentType<{ className?: string }>;
  children: ReactNode;
}) {
  return (
    <div className="mt-1.5 flex flex-wrap items-center gap-2 rounded-[10px] border border-neutral-100 bg-neutral-50 px-3.5 py-2.5">
      <Icon className="size-[15px] shrink-0 text-neutral-500" />
      {children}
    </div>
  );
}

function StepConnector() {
  return <div className="ml-6 h-3.5 w-px bg-neutral-200" />;
}

/** Rule-engine mockup: an automation rule with trigger, condition, actions. */
export default function RuleCardMockup({
  title = "Save Amazon finds to my wishlist",
  subtitle = "Shopping links get filed away automatically.",
  trigger = "A bookmark is added",
  conditions = DEFAULT_CONDITIONS,
  actions = DEFAULT_ACTIONS,
  className,
}: RuleCardMockupProps) {
  return (
    <MockupCard className={cn("max-w-[440px] bg-white p-5", className)}>
      <div className="flex items-center gap-2.5">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-neutral-100">
          <Workflow className="size-4 text-neutral-700" />
        </div>
        <div className="flex flex-col">
          <span className="text-[15px] font-semibold text-neutral-900">
            {title}
          </span>
          <span className="text-xs text-neutral-500">{subtitle}</span>
        </div>
      </div>
      <div className="mt-4 flex flex-col">
        <StepLabel>WHENEVER</StepLabel>
        <StepRow icon={Bookmark}>
          <span className="text-sm text-neutral-900">{trigger}</span>
        </StepRow>
        <StepConnector />
        <StepLabel>IF</StepLabel>
        {conditions.map((cond, idx) => (
          <div key={`${cond.label}-${cond.value ?? idx}`}>
            {cond.combinator && (
              <div className="ml-6 mt-1.5 flex items-center">
                <span className="text-[10px] font-bold tracking-[0.1em] text-neutral-400">
                  {cond.combinator}
                </span>
              </div>
            )}
            <StepRow icon={conditionIcons[cond.icon ?? "link"]}>
              <span className="text-sm text-neutral-900">{cond.label}</span>
              {cond.value && (
                <span className="rounded-md border border-neutral-200 bg-white px-2 py-[3px] font-mono text-[12.5px] text-neutral-700">
                  {cond.value}
                </span>
              )}
            </StepRow>
          </div>
        ))}
        <StepConnector />
        <StepLabel>ACTIONS</StepLabel>
        {actions.map((action, idx) => (
          <StepRow
            key={`${action.label}-${action.value ?? idx}`}
            icon={actionIcons[action.icon ?? "tag"]}
          >
            <span className="text-sm text-neutral-900">{action.label}</span>
            {action.value && (
              <span className="rounded-full border border-neutral-200 bg-white px-2.5 py-[3px] text-[12.5px] text-neutral-700">
                {action.value}
              </span>
            )}
          </StepRow>
        ))}
        <div className="mt-1.5 flex items-center justify-center gap-2 rounded-[10px] border border-dashed border-neutral-200 px-3.5 py-[9px]">
          <Plus className="size-3.5 text-neutral-400" />
          <span className="text-[13px] text-neutral-400">Add action</span>
        </div>
      </div>
    </MockupCard>
  );
}
