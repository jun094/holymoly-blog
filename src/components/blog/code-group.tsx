"use client";

import { createContext, useContext, useState } from "react";
import { cn } from "@/lib/utils";

const TabsContext = createContext<{
  activeTab: string;
  setActiveTab: (value: string) => void;
}>({ activeTab: "", setActiveTab: () => {} });

interface CodeBlockTabsProps {
  defaultValue?: string;
  children: React.ReactNode;
}

export function CodeBlockTabs({
  defaultValue = "",
  children,
}: CodeBlockTabsProps) {
  const [activeTab, setActiveTab] = useState(defaultValue);

  return (
    <TabsContext value={{ activeTab, setActiveTab }}>
      <div
        data-slot="code-group"
        className="my-6 overflow-hidden rounded-lg border border-border"
      >
        {children}
      </div>
    </TabsContext>
  );
}

export function CodeBlockTabsList({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex border-b border-border bg-muted/50">{children}</div>
  );
}

interface CodeBlockTabsTriggerProps {
  value: string;
  children: React.ReactNode;
}

export function CodeBlockTabsTrigger({
  value,
  children,
}: CodeBlockTabsTriggerProps) {
  const { activeTab, setActiveTab } = useContext(TabsContext);

  return (
    <button
      type="button"
      className={cn(
        "px-4 py-2 text-sm font-medium transition-colors",
        activeTab === value
          ? "border-b-2 border-primary text-foreground"
          : "text-muted-foreground hover:text-foreground",
      )}
      onClick={() => setActiveTab(value)}
    >
      {children}
    </button>
  );
}

interface CodeBlockTabProps {
  value: string;
  children: React.ReactNode;
}

export function CodeBlockTab({ value, children }: CodeBlockTabProps) {
  const { activeTab } = useContext(TabsContext);

  if (activeTab !== value) return null;

  return <>{children}</>;
}
