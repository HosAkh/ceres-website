import { useState } from 'react';

interface TabItem {
  id: string;
  label: string;
  caption: string;
  image: string;
  alt: string;
}

interface Props {
  baseUrl: string;
}

export default function ProcurementHeroPreview({ baseUrl }: Props) {
  const base = baseUrl.replace(/\/?$/, '/');
  const tabs: TabItem[] = [
    {
      id: 'root-cause',
      label: 'Shortage & Root Cause',
      caption: 'Weekly demand, supply, and balance with the exact PO pull-in action.',
      image: `${base}images/procurement/part-detail.webp`,
      alt: 'Ceres part shortage detail showing weekly demand, supply, balance curve, and recommended PO pull-in action',
    },
    {
      id: 'supplier-list',
      label: 'Vendor Spend & Cost-Down',
      caption: 'Verified monthly spend and cost-down percentages across active suppliers.',
      image: `${base}images/procurement/supplier-list.webp`,
      alt: 'Ceres supplier one-pager vendor list showing purchase spend and cost-down percentages by supplier',
    },
    {
      id: 'supplier-brief',
      label: 'Supplier One-Pager',
      caption: 'Printable vendor brief linking distributors to manufacturers and verified cost-downs.',
      image: `${base}images/procurement/supplier-brief.webp`,
      alt: 'Ceres supplier brief showing verified spend, cost-down totals, and linked manufacturers',
    },
  ];

  const [activeId, setActiveId] = useState(tabs[0].id);
  const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  return (
    <div className="border border-outline-variant/40 bg-surface-container-lowest industrial-shadow">
      <div
        role="tablist"
        aria-label="Procurement dashboard previews"
        className="flex flex-wrap items-center gap-1 border-b border-outline-variant/30 bg-surface-container px-3 py-2"
      >
        {tabs.map((tab) => {
          const isSelected = tab.id === active.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(tab.id)}
              className={`min-h-[2.5rem] px-3 py-1.5 font-mono text-label uppercase transition-colors ${
                isSelected
                  ? 'bg-primary-container text-on-primary'
                  : 'text-secondary hover:bg-surface-bright hover:text-on-surface'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <div className="bg-surface-container-lowest p-2 sm:p-3">
        <img
          src={active.image}
          alt={active.alt}
          width="1600"
          height="1000"
          className="block h-auto w-full border border-outline-variant/20"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant/30 bg-surface-container px-4 py-2.5">
        <p className="max-w-none text-xs text-on-surface-variant">{active.caption}</p>
        <span className="font-mono text-label uppercase text-outline">Sample Tier 1 data</span>
      </div>
    </div>
  );
}
