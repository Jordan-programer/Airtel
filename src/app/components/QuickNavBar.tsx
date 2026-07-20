'use client';
import React from 'react';
import Icon from '@/components/ui/AppIcon';

const items = [
  { icon: 'BoltIcon', label: 'Recharge', href: '#recharge' },
  { icon: 'WifiIcon', label: 'Forfaits Internet', href: '#' },
  { icon: 'HomeIcon', label: 'Haut débit', href: '#' },
  { icon: 'PhoneIcon', label: 'Forfaits Appels', href: '#' },
  { icon: 'PhoneArrowDownLeftIcon', label: 'Rappel', href: '#' },
];

export default function QuickNavBar() {
  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-secondary rounded-2xl border border-border p-2">
          <div className="flex overflow-x-auto no-scrollbar justify-around">
            {items.map((item) => (
              <a key={item.label} href={item.href} className="quick-nav-item flex-shrink-0">
                <span className="quick-nav-icon w-10 h-10 rounded-xl bg-white border border-border flex items-center justify-center text-muted-foreground shadow-sm">
                  <Icon name={item.icon as any} size={20} />
                </span>
                <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">
                  {item.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
