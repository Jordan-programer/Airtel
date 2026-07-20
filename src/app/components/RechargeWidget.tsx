'use client';
import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const tabs = [
  { id: 'prepaid', label: 'Prépayé', icon: 'DevicePhoneMobileIcon' },
  { id: 'postpaid', label: 'Postpayé', icon: 'CreditCardIcon' },
  { id: 'internet', label: 'Internet résidentiel', icon: 'WifiIcon' },
];

export default function RechargeWidget() {
  const [activeTab, setActiveTab] = useState('prepaid');
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('');

  const quickAmounts = ['500', '1000', '2000', '5000'];

  return (
    <section id="recharge" className="relative z-10 -mt-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl border border-border overflow-hidden">
          {/* Tab header */}
          <div className="flex border-b border-border">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-4 px-3 text-sm font-semibold transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'text-primary border-b-2 border-primary bg-primary/3'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                }`}
              >
                <Icon name={tab.icon as any} size={16} />
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.label.split(' ')[0]}</span>
              </button>
            ))}
          </div>

          {/* Form body */}
          <div className="p-5 sm:p-7">
            <p className="text-sm font-semibold text-foreground mb-4">
              {activeTab === 'prepaid' && 'Recharger un numéro prépayé'}
              {activeTab === 'postpaid' && 'Payer votre facture postpayée'}
              {activeTab === 'internet' && 'Recharger votre connexion internet résidentielle'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Phone input */}
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                  Numéro de téléphone
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-foreground bg-secondary rounded px-1.5 py-0.5">
                    +242
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="06 XXX XXXX"
                    className="input-phone pl-20"
                  />
                </div>
              </div>

              {/* Amount */}
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                  Montant (XAF)
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Entrez le montant"
                  className="input-phone"
                />
              </div>
            </div>

            {/* Quick amounts */}
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="text-xs text-muted-foreground self-center mr-1">
                Montant rapide :
              </span>
              {quickAmounts.map((a) => (
                <button
                  key={a}
                  onClick={() => setAmount(a)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
                    amount === a
                      ? 'bg-primary text-white border-primary'
                      : 'border-border text-muted-foreground hover:border-primary hover:text-primary'
                  }`}
                >
                  {parseInt(a).toLocaleString()} XAF
                </button>
              ))}
            </div>

            <button className="btn-primary w-full mt-5 justify-center text-base py-3.5">
              <Icon name="BoltIcon" size={18} />
              Acheter du crédit / forfait
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
