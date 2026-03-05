import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  BarChart3,
  Clock,
  Euro,
  Calendar,
  TrendingUp,
  TrendingDown,
  Search,
  Download,
  Filter,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  AlertTriangle,
  X,
  Package,
  ArrowRight,
  TrendingUp as TrendingUpIcon,
  CheckCircle2,
  Activity,
  RefreshCw
} from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, ScatterChart, Scatter, ZAxis, Legend
} from 'recharts';

import moment from 'moment';
import _ from 'lodash';

const API_URL = `http://${window.location.hostname}:5401/api`;

const translations = {
  fr: {
    dashboard: "Tableau de Bord",
    supplier_analysis: "Analyse Fournisseur",
    supplier_sheet: "Fiche Fournisseur",
    confirmations: "Suivi Confirmations",
    delays: "Analyse Retards",
    items: "Analyse Article",
    supplier_performance: "Performance Fournisseurs",
    smart_procurement: "Smart Procurement",
    interactive_view: "Vue Interactive",
    industrial_performance: "Performance industrielle et stratégique.",
    last_30_days: "Derniers 30 jours",
    export_pdf: "Exporter PDF",
    total_spent: "Total Dépenses",
    monthly_growth: "Progression mensuelle",
    orders_volume: "Volume de transactions",
    punctuality: "Ponctualité",
    target_objective: "Objectif Target: 85%",
    strategic_evolution: "Évolution Stratégique",
    cumulative_monthly: "Dépenses mensuelles cumulées",
    real: "Réel",
    budget: "Budget",
    top_suppliers: "Top Fournisseurs",
    stable_performance: "Performance Stable",
    see_full_analysis: "Voir Analyse Complète",
    strategic_analysis: "Analyse Stratégique",
    dynamic_filtering: "Filtrage dynamique et analyse croisée des données d'achats.",
    filter_engines: "Moteurs de filtrage",
    supplier: "Fournisseur",
    all_suppliers: "Tous les fournisseurs",
    article: "Article",
    all_items: "Tous les articles",
    total_selection: "Total Sélection",
    optimized_volume: "Volume de transactions optimisé",
    orders_count: "Nombre d'Ordres",
    validated_orders: "Commandes validées en base",
    order_details: "Détail des Commandes",
    export_csv: "Exporter CSV",
    date: "Date",
    quantity: "Qté",
    value: "Valeur (€)",
    status: "Statut",
    loading_profile: "Chargement du profil...",
    active: "Actif",
    global_evaluation: "Evaluation globale et KPIs de performance opérationnelle.",
    change_supplier: "Changer de fournisseur",
    spent_ytd: "Dépense YTD",
    annual_volume: "Volume annuel",
    delay_rate: "Taux de Retard",
    avg_delay: "Retard Moyen (si en retard)",
    days: "jours",
    quality_score: "Score Qualité",
    confidence_index: "Indice confiance",
    order_history: "Historique des Ordres",
    featured_articles: "Articles Phares",
    insight_analyst: "Insight Analyst",
    on_time: "À temps",
    late: "Retard",
    early: "En avance",
    delay_monitoring: "Monitoring de la ponctualité logistique et identification des risques.",
    download_report: "Télécharger Rapport Complet",
    global_delay: "Retard Global",
    delivered_on_time: "Livré Ã  Temps",
    logistics_optimized: "Logistique optimisée",
    distribution: "Distribution",
    total_flux: "Total Flux",
    risk_analysis_supplier: "Analyse de Risque par Fournisseur",
    action: "Action",
    critical: "Critique",
    attention: "Attention",
    item_benchmarking: "Comparatif multi-fournisseurs et benchmarking de prix.",
    analysis_target: "Cible de l'analyse",
    avg_price: "Prix Moyen",
    market_index: "Index marché",
    total_volume: "Volume Total",
    logistics_flux: "Flux logistique",
    budget_engaged: "Budget engagé",
    supplier_benchmark: "Benchmark Fournisseurs",
    price: "Prix",
    delay: "Délai",
    price_comparison: "Comparatif Tarifs",
    ascending_rank: "Classement Croissant",
    best_offer: "Meilleure Offre",
    market_rate: "Market rate",
    confirmation_control: "Contrôle des Confirmations",
    missing_dates_monitoring: "Surveillance des dates de confirmation manquantes par fournisseur.",
    audit_critical: "Audit Critique",
    more_than_5_missing: "Plus de 5 manquantes",
    audit_warning: "Audit Alerte",
    audit_compliant: "Audit Conforme",
    less_than_3_missing: "Moins de 3 manquantes",
    missing_dates: "Dates Manquantes",
    total_orders: "Total Commandes",
    vigilance_status: "Statut de Vigilance",
    action_required: "Action Requise",
    to_monitor: "À Surveiller",
    compliant: "Conforme",
    unconfirmed_detail: "Détail des lignes sans date de confirmation",
    order_num: "N° Ordre",
    line: "Ligne",
    article_code: "Code Art.",
    designation: "Désignation",
    date_required: "Date Requise",
    sync_problem: "Problème de Synchronisation",
    sync_error_details: "Vérifiez que le backend est lancé sur le port 5401.",
    loading_dashboard: "Chargement du tableau de bord...",
    loading_audit: "Audit des confirmations...",
    loading_benchmark: "Benchmarking articles...",
    loading_delay_analysis: "Analyse des retards...",
    loading_analysis: "Analyse en cours...",
    between_4_5_missing: "4-5 manquantes",
    units: "unités",
    orders_abbr: "ord.",
    days_abbr: "j",
    order_ref: "Réf",
    footer_tagline: "Conçu pour l'excellence opérationnelle.",
    lang: "FR"
  },
  it: {
    dashboard: "Dashboard",
    supplier_analysis: "Analisi Fornitore",
    supplier_sheet: "Scheda Fornitore",
    confirmations: "Monitoraggio Conferme",
    delays: "Analisi Ritardi",
    items: "Analisi Articolo",
    supplier_performance: "Performance Fornitori",
    smart_procurement: "Smart Procurement",
    interactive_view: "Vista Interattiva",
    industrial_performance: "Performance industriale e strategica.",
    last_30_days: "Ultimi 30 giorni",
    export_pdf: "Esporta PDF",
    total_spent: "Spesa Totale",
    monthly_growth: "Progressione mensile",
    orders_volume: "Volume di transazioni",
    punctuality: "PuntualitÃ ",
    target_objective: "Obiettivo Target: 85%",
    strategic_evolution: "Evoluzione Strategica",
    cumulative_monthly: "Spese mensili cumulate",
    real: "Reale",
    budget: "Budget",
    top_suppliers: "Top Fornitori",
    stable_performance: "Performance Stabile",
    see_full_analysis: "Vedi Analisi Completa",
    strategic_analysis: "Analisi Strategica",
    dynamic_filtering: "Filtraggio dinamico e analisi incrociata dei dati di acquisto.",
    filter_engines: "Motori di filtraggio",
    supplier: "Fornitore",
    all_suppliers: "Tutti i fornitori",
    article: "Articolo",
    all_items: "Tutti gli articoli",
    total_selection: "Totale Selezione",
    optimized_volume: "Volume di transazioni ottimizzato",
    orders_count: "Numero di Ordini",
    validated_orders: "Ordini validati nel database",
    order_details: "Dettaglio Ordini",
    export_csv: "Esporta CSV",
    date: "Data",
    quantity: "QtÃ ",
    value: "Valore (€)",
    status: "Stato",
    loading_profile: "Caricamento profilo...",
    active: "Attivo",
    global_evaluation: "Valutazione globale e KPI di performance operativa.",
    change_supplier: "Cambia fornitore",
    spent_ytd: "Spesa YTD",
    annual_volume: "Volume annuale",
    delay_rate: "Tasso di Ritardo",
    avg_delay: "Ritardo Medio (se in ritardo)",
    days: "giorni",
    quality_score: "Punteggio Qualità",
    confidence_index: "Indice di fiducia",
    order_history: "Storico Ordini",
    featured_articles: "Articoli in Primo Piano",
    insight_analyst: "Insight Analyst",
    on_time: "In tempo",
    late: "In ritardo",
    early: "In anticipo",
    delay_monitoring: "Monitoraggio della puntualitÃ  logistica e identificazione dei rischi.",
    download_report: "Scarica Report Completo",
    global_delay: "Ritardo Globale",
    delivered_on_time: "Consegnato in Tempo",
    logistics_optimized: "Logistica ottimizzata",
    distribution: "Distribuzione",
    total_flux: "Flusso Totale",
    risk_analysis_supplier: "Analisi del Rischio per Fornitore",
    action: "Azione",
    critical: "Critico",
    attention: "Attenzione",
    item_benchmarking: "Confronto multifornitore e benchmarking dei prezzi.",
    analysis_target: "Obiettivo dell'analisi",
    avg_price: "Prezzo Medio",
    market_index: "Indice di mercato",
    total_volume: "Volume Totale",
    logistics_flux: "Flusso logistico",
    budget_engaged: "Budget impegnato",
    supplier_benchmark: "Benchmark Fornitori",
    price: "Prezzo",
    delay: "Ritardo",
    price_comparison: "Confronto Tariffe",
    ascending_rank: "Classifica Crescente",
    best_offer: "Migliore Offerta",
    market_rate: "Tasso di mercato",
    confirmation_control: "Controllo Conferme",
    missing_dates_monitoring: "Monitoraggio delle date di conferma mancanti per fornitore.",
    audit_critical: "Audit Critico",
    more_than_5_missing: "Più di 5 mancanti",
    audit_warning: "Audit Allerta",
    audit_compliant: "Audit Conforme",
    less_than_3_missing: "Meno di 3 mancanti",
    missing_dates: "Date Mancanti",
    total_orders: "Ordini Totali",
    vigilance_status: "Stato di Vigilanza",
    action_required: "Azione Richiesta",
    to_monitor: "Da Monitorare",
    compliant: "Conforme",
    unconfirmed_detail: "Dettaglio righe senza data di conferma",
    order_num: "N° Ordine",
    line: "Riga",
    article_code: "Cod. Art.",
    designation: "Descrizione",
    date_required: "Data Richiesta",
    sync_problem: "Problema di Sincronizzazione",
    sync_error_details: "Verificare che il backend sia avviato sulla porta 5401.",
    loading_dashboard: "Caricamento dashboard...",
    loading_audit: "Audit conferme in corso...",
    loading_benchmark: "Benchmarking articoli...",
    loading_delay_analysis: "Analisi ritardi in corso...",
    loading_analysis: "Analisi in corso...",
    between_4_5_missing: "4 - 5 mancanti",
    units: "unitÃ ",
    orders_abbr: "ord.",
    days_abbr: "gg",
    order_ref: "Rif.",
    footer_tagline: "Progettato per l'eccellenza operativa.",
    lang: "IT"
  }
};

// --- SHARED COMPONENTS ---

const Sidebar = ({ activeTab, setActiveTab, lang, setLang }) => {
  const t = translations[lang];
  const menuItems = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'supplier_analysis', label: t.supplier_analysis, icon: BarChart3 },
    { id: 'supplier_sheet', label: t.supplier_sheet, icon: Users },
    { id: 'confirmations', label: t.confirmations, icon: CheckCircle2 },
    { id: 'delays', label: t.delays, icon: Clock },
    { id: 'items', label: t.items, icon: Package },
    { id: 'performance', label: t.supplier_performance, icon: Activity },
  ];

  return (
    <aside className="w-56 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col fixed h-full z-20 transition-all shadow-xl shadow-slate-200/50 dark:shadow-none">
      <div className="p-8 flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/30">
          <Euro size={28} />
        </div>
        <div>
          <h1 className="font-black text-lg leading-tight tracking-tight">Acquisto Pro</h1>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] font-bold">{t.smart_procurement}</p>
        </div>
      </div>
      <div className="px-8 pb-4 flex gap-2">
        <button onClick={() => setLang('fr')} className={`px-2 py-1 rounded text-[10px] font-black ${lang === 'fr' ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-slate-100 text-slate-400'}`}>FR</button>
        <button onClick={() => setLang('it')} className={`px-2 py-1 rounded text-[10px] font-black ${lang === 'it' ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-slate-100 text-slate-400'}`}>IT</button>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl font-bold text-sm transition-all duration-300 group ${activeTab === item.id
              ? 'bg-primary text-white shadow-lg shadow-primary/25 translate-x-1'
              : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:translate-x-1'
              }`}
          >
            <item.icon size={20} className={activeTab === item.id ? 'text-white' : 'group-hover:text-primary transition-colors'} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

    </aside>
  );
};

const KPICard = ({ title, value, trend, subtext, icon: Icon, color = "primary" }) => {
  const colorClasses = {
    primary: "text-primary bg-primary/10 shadow-primary/20",
    emerald: "text-emerald-500 bg-emerald-500/10 shadow-emerald-500/20",
    rose: "text-rose-500 bg-rose-500/10 shadow-rose-500/20",
    amber: "text-amber-500 bg-amber-500/10 shadow-amber-500/20"
  };

  return (
    <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.10em]">{title}</p>
        <div className={`${colorClasses[color]} p-2 rounded-xl shadow-lg`}>
          <Icon size={18} />
        </div>
      </div>
      <div className="flex items-baseline gap-3">
        <h3 className="text-xl font-black tracking-tight">{value}</h3>
        {trend !== undefined && (
          <span className={`text-sm font-black flex items-center px-2 py-1 rounded-full ${trend >= 0 ? 'text-emerald-500 bg-emerald-500/10' : 'text-rose-500 bg-rose-500/10'}`}>
            {trend >= 0 ? <TrendingUp size={14} className="mr-1" /> : <TrendingDown size={14} className="mr-1" />}
            {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div className="mt-4 flex items-center gap-2">
        <div className="h-1.5 flex-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div className={`h-full bg-${color === 'emerald' ? 'emerald-500' : color === 'rose' ? 'rose-500' : 'primary'} rounded-full`} style={{ width: '70%' }}></div>
        </div>
        <p className="text-xs font-bold text-slate-400">{subtext}</p>
      </div>
    </div>
  );
};

// --- PAGE COMPONENTS ---

const Dashboard = ({ summary, lang }) => {
  const t = translations[lang];
  if (!summary) return <div className="animate-pulse">{t.loading_dashboard}</div>;

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-full">{t.interactive_view}</span>
          </div>
          <h2 className="text-lg font-black tracking-tight mb-0.5">{t.dashboard}</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{t.industrial_performance}</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-6 py-4 rounded-2xl flex items-center gap-3 font-bold text-sm hover:shadow-lg transition-all">
            <Calendar size={20} />
            {t.last_30_days}
          </button>
          <button className="bg-primary text-white px-8 py-4 rounded-2xl font-black text-sm shadow-xl shadow-primary/30 hover:brightness-110 active:scale-95 transition-all">
            {t.export_pdf}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KPICard
          title={t.total_spent}
          value={`${(summary.totalSpent / 1000).toFixed(1)}k€`}
          trend={12.4}
          subtext={t.monthly_growth}
          icon={Euro}
        />
        <KPICard
          title={t.orders_count}
          value={summary.totalOrders}
          trend={-5.2}
          subtext={t.orders_volume}
          icon={ShoppingCart}
          color="amber"
        />
        <KPICard
          title={t.punctuality}
          value={`${summary.onTimeRate?.toFixed(1)}%`}
          trend={0.8}
          subtext={t.target_objective}
          icon={Clock}
          color="emerald"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-[1.5rem] border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h4 className="font-black text-2xl mb-1">{t.strategic_evolution}</h4>
              <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">{t.cumulative_monthly}</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-xl border border-primary/10">
                <div className="w-3 h-3 bg-primary rounded-full shadow-[0_0_8px_rgba(19,127,236,0.6)]"></div>
                <span className="text-xs font-black text-primary">{t.real}</span>
              </div>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={summary.monthlyTrend}>
                <defs>
                  <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#137fec" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#137fec" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="6 6" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="mese" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 700 }} dy={20} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 700 }} dx={-20} />
                <Tooltip
                  contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.1)', padding: '20px' }}
                  itemStyle={{ fontWeight: 800, color: '#137fec' }}
                  labelStyle={{ fontWeight: 900, marginBottom: '8px', color: '#64748b' }}
                  formatter={(value) => [`${value.toLocaleString()} €`, t.budget]}
                />
                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="#137fec"
                  strokeWidth={6}
                  dot={{ r: 8, fill: '#fff', strokeWidth: 4, stroke: '#137fec' }}
                  activeDot={{ r: 12, shadow: '0 0 20px rgba(19,127,236,0.4)' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-[1.5rem] border border-slate-100 dark:border-slate-800 shadow-sm">
          <h4 className="font-black text-2xl mb-10">{t.top_suppliers}</h4>
          <div className="space-y-8">
            {summary.topSuppliers?.map((supplier, idx) => (
              <div key={idx} className="group cursor-default">
                <div className="flex justify-between items-end mb-3">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center font-black text-primary group-hover:bg-primary group-hover:text-white transition-all">
                      {supplier.name?.[0]}
                    </div>
                    <div>
                      <span className="block font-black text-slate-800 dark:text-slate-100 group-hover:text-primary transition-colors">{supplier.name}</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.stable_performance}</span>
                    </div>
                  </div>
                  <span className="font-black text-slate-900 dark:text-slate-100">{(supplier.value / 1000).toFixed(1)}k€</span>
                </div>
                <div className="w-full bg-slate-50 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(19,127,236,0.2)]"
                    style={{ width: `${(supplier.value / summary.topSuppliers[0].value) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-10 py-5 rounded-2xl border-2 border-slate-100 dark:border-slate-800 font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-50 transition-all">
            {t.see_full_analysis}
          </button>
        </div>
      </div>
    </div>
  );
};

const SupplierAnalysis = ({ suppliers, items, lang }) => {
  const t = translations[lang];
  const [selectedSupplier, setSelectedSupplier] = useState('Tous');
  const [selectedItem, setSelectedItem] = useState('Tous');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`${API_URL}/data`);
        let filtered = response.data;
        if (selectedSupplier !== 'Tous') {
          filtered = filtered.filter(d => d.fournisseur === selectedSupplier);
        }
        if (selectedItem !== 'Tous') {
          filtered = filtered.filter(d => d.article === selectedItem);
        }
        setData(filtered);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllData();
  }, [selectedSupplier, selectedItem]);

  if (loading && data.length === 0) return (
    <div className="flex flex-col items-center justify-center h-96 space-y-4">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      <p className="font-black text-slate-400 uppercase tracking-widest text-xs">{t.loading_analysis}</p>
    </div>
  );

  const totalVal = _.sumBy(data, 'valeur');
  const count = data.length;

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header>
        <h2 className="text-3xl font-black tracking-tight mb-2">{t.strategic_analysis}</h2>
        <p className="text-slate-500 text-lg font-medium">{t.dynamic_filtering}</p>
      </header>

      <section className="bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3 mb-8">
          <Filter className="text-primary" size={24} />
          <h3 className="text-2xl font-black">{t.filter_engines}</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="space-y-3">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">{t.supplier}</label>
            <select
              value={selectedSupplier}
              onChange={(e) => setSelectedSupplier(e.target.value)}
              className="w-full h-16 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 font-bold text-slate-700 focus:ring-4 focus:ring-primary/20 transition-all outline-none"
            >
              <option value="Tous">{t.all_suppliers}</option>
              {suppliers.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="space-y-3">
            <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">{t.article}</label>
            <select
              value={selectedItem}
              onChange={(e) => setSelectedItem(e.target.value)}
              className="w-full h-16 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 font-bold text-slate-700 focus:ring-4 focus:ring-primary/20 transition-all outline-none"
            >
              <option value="Tous">{t.all_items}</option>
              {items.map(i => <option key={i} value={i}>{i}</option>)}
            </select>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-primary p-10 rounded-[2.5rem] text-white shadow-2xl shadow-primary/30 relative overflow-hidden group">
          <div className="relative z-10">
            <p className="font-bold opacity-80 uppercase tracking-widest text-xs mb-2">{t.total_selection}</p>
            <h4 className="text-4xl font-black tracking-tighter mb-4">{totalVal.toLocaleString()} €</h4>
            <div className="flex items-center gap-3 bg-white/20 w-fit px-4 py-2 rounded-2xl backdrop-blur-md">
              <TrendingUp size={20} />
              <span className="font-black">{t.optimized_volume}</span>
            </div>
          </div>
          <Euro className="absolute -right-10 -bottom-10 opacity-10 group-hover:rotate-12 transition-transform duration-700" size={240} />
        </div>
        <div className="bg-slate-900 p-10 rounded-[2.5rem] text-white shadow-2xl shadow-slate-900/40 relative overflow-hidden group">
          <div className="relative z-10">
            <p className="font-bold opacity-80 uppercase tracking-widest text-xs mb-2">{t.orders_count}</p>
            <h4 className="text-4xl font-black tracking-tighter mb-4">{count}</h4>
            <div className="flex items-center gap-3 bg-white/20 w-fit px-4 py-2 rounded-2xl backdrop-blur-md">
              <CheckCircle2 size={20} />
              <span className="font-black">{t.validated_orders}</span>
            </div>
          </div>
          <ShoppingCart className="absolute -right-10 -bottom-10 opacity-10 group-hover:-rotate-12 transition-transform duration-700" size={240} />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-10 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center">
          <h4 className="text-2xl font-black tracking-tight">{t.order_details}</h4>
          <button className="text-primary font-black text-sm uppercase tracking-widest flex items-center gap-2 group">
            {t.export_csv} <Download size={18} className="group-hover:translate-y-1 transition-transform" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-400 text-[9px] font-black uppercase tracking-[0.1em]">
                <th className="px-6 py-3">{t.date}</th>
                <th className="px-6 py-3">{t.article}</th>
                <th className="px-6 py-3">{t.supplier}</th>
                <th className="px-6 py-3">{t.quantity}</th>
                <th className="px-6 py-3 text-right">{t.value}</th>
                <th className="px-6 py-3">{t.status}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
              {data.slice(0, 15).map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-all group">
                  <td className="px-5 py-2 font-bold text-slate-500 whitespace-nowrap text-[10px]">{moment(row.dateRequest).format('DD/MM/YYYY')}</td>
                  <td className="px-5 py-2 font-black text-slate-800 dark:text-slate-100 group-hover:text-primary transition-colors text-[10px]">{row.article}</td>
                  <td className="px-5 py-2 font-bold text-slate-500 text-[10px]">{row.fournisseur}</td>
                  <td className="px-5 py-2 font-black text-[10px]">{row.qte}</td>
                  <td className="px-5 py-2 font-black text-right text-sm">{row.valeur.toLocaleString()}</td>
                  <td className="px-5 py-2">
                    <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-tight ${row.status === 'En retard' ? 'bg-rose-100 text-rose-600' : row.status === 'En avance' ? 'bg-blue-100 text-blue-600' : 'bg-emerald-100 text-emerald-600'
                      }`}>
                      {lang === 'fr' ? row.status : (row.status === 'À temps' ? t.on_time : row.status === 'En avance' ? t.early : t.late)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const SupplierSheet = ({ suppliers, lang, selected, setSelected }) => {
  const t = translations[lang];
  const [data, setData] = useState(null);
  const [allStats, setAllStats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    if (!selected) return;
    setCurrentPage(1);
    if (selected === 'all') {
      const fetchAll = async () => {
        setLoading(true);
        try {
          const res = await axios.get(`${API_URL}/all-suppliers-stats`);
          setAllStats(res.data);
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
      };
      fetchAll();
    } else {
      const fetchSupplier = async () => {
        setLoading(true);
        try {
          const res = await axios.get(`${API_URL}/supplier/${selected}`);
          setData(res.data);
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
      };
      fetchSupplier();
    }
  }, [selected]);

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-96 space-y-4">
      <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="font-black text-slate-400 uppercase tracking-widest text-xs">{t.loading_profile}</p>
    </div>
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentOrders = data?.orders ? data.orders.slice(indexOfFirstItem, indexOfLastItem) : [];
  const totalPages = data?.orders ? Math.ceil(data.orders.length / itemsPerPage) : 0;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-4">
        <div className="flex gap-8 items-center">
          <div className="w-20 h-20 rounded-3xl bg-primary flex items-center justify-center text-white shadow-2xl shadow-primary/40 rotate-3">
            <Users size={40} />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h2 className="text-3xl font-black tracking-tight">{selected === 'all' ? (lang === 'fr' ? "Tous les Fournisseurs" : "Tutti i Fornitori") : (data?.name)}</h2>
              <span className="px-4 py-1.5 bg-emerald-100 text-emerald-600 text-[10px] font-black uppercase tracking-widest rounded-full border-2 border-emerald-200">{t.active}</span>
            </div>
            <p className="text-slate-500 text-lg font-medium">{selected === 'all' ? (lang === 'fr' ? "Vue globale du panel fournisseurs." : "Vista globale del pannello fornitori.") : t.global_evaluation}</p>
          </div>
        </div>
        <div className="min-w-[300px]">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">{t.change_supplier}</label>
          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            className="w-full h-14 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-2xl px-6 font-black text-slate-700 focus:border-primary transition-all outline-none"
          >
            <option value="all">{lang === 'fr' ? "Tous les fournisseurs" : "Tutti i fornitori"}</option>
            {suppliers.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </header>

      {selected === 'all' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {allStats.map((sup, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border-2 border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
              <h4 className="font-black text-xl text-sky-500 mb-6 truncate border-b-2 border-slate-50 dark:border-slate-800 pb-3">{sup.name}</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <p className="text-[9px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">{t.spent_ytd}</p>
                  <p className="font-black text-lg text-slate-900 dark:text-white">{(sup.totalSpent / 1000).toFixed(1)}k€</p>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <p className="text-[9px] font-black text-rose-600 dark:text-rose-400 uppercase tracking-widest mb-1">{t.delay_rate}</p>
                  <p className={`font-black text-lg ${sup.delayRate > 20 ? 'text-rose-600' : 'text-emerald-600'}`}>{sup.delayRate.toFixed(1)}%</p>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <p className="text-[9px] font-black text-amber-600 dark:text-amber-400 uppercase tracking-widest mb-1">{t.avg_delay}</p>
                  <p className="font-black text-lg text-slate-900 dark:text-white">{sup.avgDelay.toFixed(1)} {t.days_abbr}</p>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <p className="text-[9px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mb-1">Score</p>
                  <p className={`font-black text-lg ${sup.perfScore > 90 ? 'text-emerald-500' : sup.perfScore > 70 ? 'text-indigo-500' : 'text-primary'}`}>{sup.perfScore}</p>
                </div>
              </div>
              <button
                onClick={() => setSelected(sup.name)}
                className="w-full mt-6 py-4 rounded-xl bg-slate-700 text-white font-black text-[11px] uppercase tracking-[0.15em] shadow-[0_6px_0_0_#334155] active:shadow-none active:translate-y-[4px] hover:bg-slate-800 transition-all border-b-4 border-slate-900"
              >
                {t.see_full_analysis}
              </button>
            </div>
          ))}
        </div>
      ) : data && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard title={t.spent_ytd} value={`${(data.totalSpent / 1000).toFixed(1)}k€`} trend={14.2} subtext={t.annual_volume} icon={Euro} />
            <KPICard title={t.delay_rate} value={`${data.delayRate.toFixed(1)}%`} trend={-2.1} subtext={t.punctuality} icon={Clock} color="rose" />
            <KPICard title={t.avg_delay} value={`${data.avgDelay.toFixed(1)} ${t.days}`} trend={0} subtext={t.delay} icon={AlertCircle} color="amber" />
            <KPICard title={t.quality_score} value="4.8/5" trend={5} subtext={t.confidence_index} icon={CheckCircle2} color="emerald" />
          </div>

          <div className="space-y-8">
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden text-xs">
              <div className="p-6 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center">
                <h4 className="text-xl font-black tracking-tight">{t.order_history} ({data.orders.length})</h4>
                <Euro size={20} className="text-slate-100 dark:text-slate-800" />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                      <th className="px-6 py-4">{t.order_ref}</th>
                      <th className="px-6 py-4">{t.article}</th>
                      <th className="px-6 py-4">{t.date}</th>
                      <th className="px-6 py-4 text-right">{t.value}</th>
                      <th className="px-6 py-4">{t.status}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                    {currentOrders.map((row, i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-3 font-bold text-primary">{row.orderNum}</td>
                        <td className="px-6 py-3 font-black group-hover:translate-x-1 transition-transform max-w-[400px] truncate">{row.article}</td>
                        <td className="px-6 py-3 text-slate-500 font-bold">{moment(row.dateRequest).format('DD MMM YYYY')}</td>
                        <td className="px-6 py-3 font-black text-right text-sm">{row.valeur.toLocaleString()} €</td>
                        <td className="px-6 py-3">
                          <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${row.status === 'En retard' ? 'bg-rose-100 text-rose-600' : row.status === 'En avance' ? 'bg-blue-100 text-blue-600' : 'bg-emerald-100 text-emerald-600'
                            }`}>
                            {lang === 'fr' ? row.status : (row.status === 'À temps' ? t.on_time : row.status === 'En avance' ? t.early : t.late)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {totalPages > 1 && (
                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex justify-center items-center gap-2">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(prev => prev - 1)}
                    className="p-2 rounded-lg hover:bg-white dark:hover:bg-slate-700 disabled:opacity-30 transition-all font-black"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <div className="flex gap-1">
                    {[...Array(totalPages)].map((_, i) => {
                      if (totalPages > 8) {
                        if (i + 1 === 1 || i + 1 === totalPages || (i + 1 >= currentPage - 1 && i + 1 <= currentPage + 1)) {
                          return (
                            <button
                              key={i}
                              onClick={() => setCurrentPage(i + 1)}
                              className={`w-8 h-8 rounded-lg font-black transition-all ${currentPage === i + 1 ? 'bg-primary text-white' : 'hover:bg-white dark:hover:bg-slate-700 text-slate-400'}`}
                            >
                              {i + 1}
                            </button>
                          );
                        } else if (i + 1 === currentPage - 2 || i + 1 === currentPage + 2) {
                          return <span key={i} className="px-1 text-slate-300">...</span>;
                        }
                        return null;
                      }
                      return (
                        <button
                          key={i}
                          onClick={() => setCurrentPage(i + 1)}
                          className={`w-8 h-8 rounded-lg font-black transition-all ${currentPage === i + 1 ? 'bg-primary text-white' : 'hover:bg-white dark:hover:bg-slate-700 text-slate-400'}`}
                        >
                          {i + 1}
                        </button>
                      );
                    })}
                  </div>
                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(prev => prev + 1)}
                    className="p-2 rounded-lg hover:bg-white dark:hover:bg-slate-700 disabled:opacity-30 transition-all font-black"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden h-full">
                <h4 className="text-xl font-black mb-6 relative z-10">{t.featured_articles}</h4>
                <div className="space-y-4 relative z-10">
                  {data.topArticles.map((art, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-white/5 p-3 rounded-2xl backdrop-blur-sm border border-white/5 hover:bg-white/10 transition-colors text-xs">
                      <div className="flex items-center gap-3 flex-1 min-w-0 mr-4">
                        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-black text-[10px] flex-shrink-0">0{idx + 1}</div>
                        <span className="font-bold truncate">{art.name}</span>
                      </div>
                      <span className="font-black text-primary">{(art.value / 1000).toFixed(1)}k€</span>
                    </div>
                  ))}
                </div>
                <Package className="absolute -right-12 -bottom-12 opacity-10" size={180} />
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-primary p-8 rounded-[2.5rem] text-white flex flex-col justify-center h-full min-h-[200px]">
                <h4 className="text-lg font-black mb-3 flex items-center gap-2">
                  <AlertCircle size={18} /> {t.insight_analyst}
                </h4>
                <p className="text-sm font-bold leading-relaxed opacity-90 italic">
                  {lang === 'fr'
                    ? "\"Performance opérationnelle analysée. La diversification des flux et l'optimisation des dates de confirmation sont les leviers majeurs pour ce partenaire.\""
                    : "\"Performance operativa analizzata. La diversificazione dei flussi e l'ottimizzazione delle date di conferma sono le leve principali per questo partner.\""}
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};


const DelaysAnalysis = ({ suppliers, lang }) => {
  const t = translations[lang];
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState('Tous');

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${API_URL}/delays-report`);
        setReport(res.data);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    fetch();
  }, []);

  if (loading || !report) return (
    <div className="flex flex-col items-center justify-center h-96 space-y-4">
      <div className="w-12 h-12 border-4 border-rose-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="font-black text-slate-400 uppercase tracking-widest text-xs">{t.loading_delay_analysis}</p>
    </div>
  );

  // Filter logic based on selection
  const filteredOrders = selectedSupplier === 'Tous'
    ? report.orders
    : report.orders.filter(o => o.fournisseur === selectedSupplier);

  const stats = {
    late: filteredOrders.filter(o => o.status === 'En retard').length,
    onTime: filteredOrders.filter(o => o.status === 'À temps').length,
    early: filteredOrders.filter(o => o.status === 'En avance').length,
    total: filteredOrders.length
  };

  const avgDelay = _.meanBy(filteredOrders.filter(o => o.delay > 0), 'delay') || 0;

  const pieData = [
    { name: t.on_time, value: stats.onTime, color: '#10b981' },
    { name: t.late, value: stats.late, color: '#ef4444' },
    { name: t.early, value: stats.early, color: '#137fec' },
  ];

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight mb-2">{t.delays}</h2>
          <p className="text-slate-500 text-lg font-medium">{t.delay_monitoring}</p>
        </div>
        <div className="flex gap-4 items-end">
          <div className="min-w-[250px]">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">{t.supplier}</label>
            <select
              value={selectedSupplier}
              onChange={(e) => setSelectedSupplier(e.target.value)}
              className="w-full h-14 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-2xl px-6 font-black text-slate-700 focus:border-primary transition-all outline-none"
            >
              <option value="Tous">{t.all_suppliers}</option>
              {suppliers.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <button className="bg-primary text-white px-10 py-5 rounded-2xl font-black text-sm shadow-xl shadow-primary/30 hover:brightness-110 active:scale-95 transition-all">
            {t.download_report}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <KPICard title={t.global_delay} value={`${((stats.late / stats.total) * 100).toFixed(1)}%`} trend={2.1} subtext="Baseline: 10%" icon={AlertCircle} color="rose" />
        <KPICard title={t.delivered_on_time} value={stats.onTime} trend={-1.5} subtext={t.stable_performance} icon={CheckCircle2} color="emerald" />
        <KPICard title={t.early} value={stats.early} trend={4.2} subtext={t.logistics_optimized} icon={TrendingUp} color="primary" />
        <KPICard title={t.avg_delay} value={`${avgDelay.toFixed(1)} ${t.days}`} trend={0} subtext={t.market_index} icon={Clock} color="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm">
          <h4 className="font-black text-2xl mb-10">{t.distribution}</h4>
          <div className="h-64 flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                  itemStyle={{ fontWeight: 800 }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-black">{stats.total}</span>
              <span className="text-[10px] font-black uppercase text-slate-400">{t.total_flux}</span>
            </div>
          </div>
          <div className="mt-8 space-y-4">
            {pieData.map(d => (
              <div key={d.name} className="flex justify-between items-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }}></div>
                  <span className="font-bold text-sm">{d.name}</span>
                </div>
                <span className="font-black">{d.value} {t.units}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
          <h4 className="text-2xl font-black mb-10">{selectedSupplier === 'Tous' ? t.risk_analysis_supplier : `PO Audit: ${selectedSupplier}`}</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                  <th className="px-8 py-6">{t.article}</th>
                  <th className="px-8 py-6">{t.date}</th>
                  <th className="px-8 py-6">{t.delay} ({t.days_abbr})</th>
                  <th className="px-8 py-6">{t.status}</th>
                  <th className="px-8 py-6 text-right">{t.action}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-800 text-sm">
                {filteredOrders.slice(0, 10).map((o, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-8 py-6 font-black text-slate-800 dark:text-slate-100">{o.article}</td>
                    <td className="px-8 py-6 text-slate-500 font-bold">{moment(o.dateRequest).format('DD/MM/YYYY')}</td>
                    <td className="px-8 py-6 font-black text-slate-500">{o.delay} {t.days_abbr}</td>
                    <td className="px-8 py-6">
                      <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest ${o.status === 'En retard' ? 'bg-rose-100 text-rose-600' : o.status === 'En avance' ? 'bg-blue-100 text-blue-600' : 'bg-emerald-100 text-emerald-600'
                        }`}>
                        {lang === 'fr' ? o.status : (o.status === 'À temps' ? t.on_time : o.status === 'En avance' ? t.early : t.late)}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-primary transition-all">
                        <ChevronRight size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const ItemsAnalysis = ({ items, lang }) => {
  const t = translations[lang];
  const [selected, setSelected] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (items.length > 0 && !selected) setSelected(items[0]);
  }, [items]);

  useEffect(() => {
    if (!selected) return;
    const fetch = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${API_URL}/item/${selected}`);
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [selected]);

  if (loading || !data) return (
    <div className="flex flex-col items-center justify-center h-96 space-y-4">
      <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="font-black text-slate-400 uppercase tracking-widest text-xs">{t.loading_benchmark}</p>
    </div>
  );

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-3xl font-black tracking-tight mb-2">{t.items}</h2>
          <p className="text-slate-500 text-lg font-medium">{t.item_benchmarking}</p>
        </div>
        <div className="min-w-[350px]">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">{t.analysis_target}</label>
          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            className="w-full h-16 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-2xl px-6 font-black text-slate-700 focus:border-primary transition-all outline-none"
          >
            {items.map(i => <option key={i} value={i}>{i}</option>)}
          </select>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KPICard title={t.avg_price} value={`${data.avgPrice.toFixed(1)} €`} trend={2.4} subtext={t.market_index} icon={Euro} color="primary" />
        <KPICard title={t.total_volume} value={data.nbOrders} trend={10} subtext={t.logistics_flux} icon={Package} color="amber" />
        <KPICard title={t.total_spent} value={`${(data.totalSpent / 1000).toFixed(1)}k€`} trend={0} subtext={t.budget_engaged} icon={Euro} color="emerald" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
          <h4 className="text-2xl font-black mb-10">{t.supplier_benchmark}</h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="6 6" stroke="#f1f5f9" />
                <XAxis type="number" dataKey="avgPrice" name={t.price} unit="€" axisLine={false} tickLine={false} tick={{ fontWeight: 700 }} />
                <YAxis type="number" dataKey="avgDelay" name={t.delay} unit={` ${t.days_abbr}`} axisLine={false} tickLine={false} tick={{ fontWeight: 700 }} />
                <ZAxis type="number" range={[100, 1000]} />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
                <Scatter name={t.all_suppliers} data={data.suppliers} fill="#137fec">
                  {data.suppliers.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.avgDelay > 5 ? '#ef4444' : '#137fec'} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 p-6 bg-slate-50 dark:bg-slate-800/80 rounded-3xl flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white flex-shrink-0">
              <TrendingUpIcon size={20} />
            </div>
            <p className="text-sm font-bold text-slate-600 leading-relaxed italic">
              {lang === 'fr'
                ? "\"L'analyse montre une corrélation forte entre le prix élevé et la fiabilité. Les fournisseurs premium assurent 95% de on-time delivery.\""
                : "\"L'analisi mostra una forte correlazione tra il prezzo elevato e l'affidabilitÃ . I fornitori premium assicurano il 95% di consegne puntuali.\""}
            </p>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col">
          <div className="p-10 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center">
            <h4 className="text-2xl font-black tracking-tight">{t.price_comparison}</h4>
            <span className="text-xs font-black uppercase tracking-widest text-slate-400">{t.ascending_rank}</span>
          </div>
          <div className="flex-1 p-10 space-y-8">
            {_.orderBy(data.suppliers, ['avgPrice'], ['asc']).slice(0, 5).map((s, idx) => (
              <div key={idx} className="flex justify-between items-center group">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black ${idx === 0 ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' : 'bg-slate-50 text-slate-400'}`}>
                    {idx + 1}
                  </div>
                  <div>
                    <span className="block font-black text-slate-800 dark:text-slate-100 group-hover:text-primary transition-colors">{s.name}</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.delay}: {s.avgDelay.toFixed(1)}{t.days[0]}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="block font-black text-2xl">{s.avgPrice.toFixed(1)} €</span>
                  <span className={`text-[10px] font-black uppercase tracking-widest ${idx === 0 ? 'text-emerald-500' : 'text-slate-400'}`}>
                    {idx === 0 ? t.best_offer : t.market_rate}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ConfirmationControl = ({ lang }) => {
  const t = translations[lang];
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [expandedSupplier, setExpandedSupplier] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${API_URL}/unconfirmed-stats`);
        setStats(res.data);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    fetch();
  }, []);

  const toggleExpand = (name) => {
    setExpandedSupplier(expandedSupplier === name ? null : name);
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-96 space-y-4">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      <p className="font-black text-slate-400 uppercase tracking-widest text-xs">{t.loading_audit}</p>
    </div>
  );

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header>
        <h2 className="text-3xl font-black tracking-tight mb-2">{t.confirmation_control}</h2>
        <p className="text-slate-500 text-lg font-medium">{t.missing_dates_monitoring}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KPICard title={t.audit_critical} value={stats.filter(s => s.status === 'critical').length} icon={AlertCircle} color="rose" subtext={t.more_than_5_missing} />
        <KPICard title={t.audit_warning} value={stats.filter(s => s.status === 'warning').length} icon={Clock} color="amber" subtext="4-5 manquantes" />
        <KPICard title={t.audit_compliant} value={stats.filter(s => s.status === 'good').length} icon={CheckCircle2} color="emerald" subtext={t.less_than_3_missing} />
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                <th className="px-8 py-6">{t.supplier}</th>
                <th className="px-8 py-6">{t.missing_dates}</th>
                <th className="px-8 py-6">{t.total_orders}</th>
                <th className="px-8 py-6">{t.vigilance_status}</th>
                <th className="px-8 py-6 text-right">{t.action}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800 text-sm">
              {stats.map((s, i) => (
                <React.Fragment key={i}>
                  <tr
                    className={`hover:bg-slate-50 transition-colors cursor-pointer ${expandedSupplier === s.name ? 'bg-slate-50/50' : ''}`}
                    onClick={() => toggleExpand(s.name)}
                  >
                    <td className="px-8 py-6 font-black text-slate-800 dark:text-slate-100">{s.name}</td>
                    <td className="px-8 py-6 font-black text-center">
                      <span className={`text-lg ${s.status === 'critical' ? 'text-rose-500' : s.status === 'warning' ? 'text-amber-500' : 'text-emerald-500'}`}>
                        {s.missingCount}
                      </span>
                    </td>
                    <td className="px-8 py-6 font-bold text-slate-500 text-center">{s.totalOrders}</td>
                    <td className="px-8 py-6">
                      <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest ${s.status === 'critical' ? 'bg-rose-100 text-rose-600' :
                        s.status === 'warning' ? 'bg-amber-100 text-amber-600' :
                          'bg-emerald-100 text-emerald-600'
                        }`}>
                        {s.status === 'critical' ? t.action_required : s.status === 'warning' ? t.to_monitor : t.compliant}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right text-slate-400">
                      {expandedSupplier === s.name ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </td>
                  </tr>
                  {expandedSupplier === s.name && (
                    <tr className="bg-slate-50/30">
                      <td colSpan="5" className="px-8 py-6 border-t border-slate-100 italic">
                        <div className="mb-4 flex items-center gap-2 text-primary font-black uppercase tracking-widest text-[10px]">
                          <ShoppingCart size={14} /> {t.unconfirmed_detail}
                        </div>
                        <table className="w-full text-left text-[11px]">
                          <thead>
                            <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400">
                              <th className="pb-2">{t.order_num}</th>
                              <th className="pb-2">{t.line}</th>
                              <th className="pb-2">{t.article_code}</th>
                              <th className="pb-2">{t.designation}</th>
                              <th className="pb-2">{t.date_required}</th>
                              <th className="pb-2 text-right">{t.quantity}</th>
                              <th className="pb-2 text-right">{t.value}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {s.unconfirmedOrders.map((ord, oidx) => (
                              <tr key={oidx} className="border-b border-slate-50 last:border-0 hover:bg-white transition-colors">
                                <td className="py-2 font-bold text-primary">{ord.orderNum}</td>
                                <td className="py-2 text-slate-500">{ord.orderLine}</td>
                                <td className="py-2 font-mono text-slate-600">{ord.articleId}</td>
                                <td className="py-2 font-black">{ord.article}</td>
                                <td className="py-2 text-slate-500">{moment(ord.dateRequest).format('DD/MM/YYYY')}</td>
                                <td className="py-2 text-right">{ord.qte}</td>
                                <td className="py-2 text-right font-bold">{ord.valeur.toLocaleString()}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const SupplierPerformance = ({ lang, setActiveTab, setSelectedSupplier }) => {
  const t = translations[lang];
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState('all');
  const [focusedSupplier, setFocusedSupplier] = useState(null);
  const [supplierOrders, setSupplierOrders] = useState(null);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showOnlyNC, setShowOnlyNC] = useState(false);
  const [showOnlyLate, setShowOnlyLate] = useState(false);

  // Stats pour les alertes orphelines (M06)
  const [performanceAlerts, setPerformanceAlerts] = useState({ hasAlerts: false, orphanSuppliers: [] });
  const [showAlarmsModal, setShowAlarmsModal] = useState(false);

  // Recherche globale
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [globalSearchResults, setGlobalSearchResults] = useState([]);
  const [searchingGlobal, setSearchingGlobal] = useState(false);
  const [latestNCs, setLatestNCs] = useState([]);

  // Automation
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState(moment().format('HH:mm'));

  const handleSupplierClick = (supplier) => {
    setSelectedSupplier(supplier);
    setActiveTab('supplier_sheet');
  };

  const handleManualSync = async () => {
    setIsSyncing(true);
    try {
      await axios.post(`${API_URL}/trigger-extraction`);
      setLastSync(moment().format('HH:mm'));
      // Refresh data
      const res = await axios.get(`${API_URL}/supplier-performance`);
      setData(res.data);
    } catch (err) {
      console.error("Sync failed:", err);
    } finally {
      setTimeout(() => setIsSyncing(false), 2000);
    }
  };

  useEffect(() => {
    const fetchPerformance = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${API_URL}/supplier-performance`);
        setData(res.data);
        if (res.data.length > 0) {
          setSelectedMonth('all');
        }
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchPerformance();

    // Fetch latest 3 NCs
    const fetchNCs = async () => {
      try {
        const res = await axios.get(`${API_URL}/latest-ncs`);
        setLatestNCs(res.data);
      } catch (err) { console.error(err); }
    };
    fetchNCs();

    // Fetch Performance Alerts (suppliers in RNC but missing from app)
    const fetchAlerts = async () => {
      try {
        const res = await axios.get(`${API_URL}/performance-alerts`);
        setPerformanceAlerts(res.data);
      } catch (err) { console.error(err); }
    };
    fetchAlerts();
  }, []);

  // Handle Global Search with debounce effect (simple)
  useEffect(() => {
    if (!globalSearchQuery || globalSearchQuery.length < 2) {
      setGlobalSearchResults([]);
      return;
    }
    const delayDebounce = setTimeout(async () => {
      setSearchingGlobal(true);
      try {
        const res = await axios.get(`${API_URL}/search-orders?q=${encodeURIComponent(globalSearchQuery)}`);
        setGlobalSearchResults(res.data);
      } catch (err) { console.error(err); }
      finally { setSearchingGlobal(false); }
    }, 500);
    return () => clearTimeout(delayDebounce);
  }, [globalSearchQuery]);

  useEffect(() => {
    if (!focusedSupplier) { setSupplierOrders(null); return; }
    const fetchOrders = async () => {
      setLoadingOrders(true);
      try {
        const res = await axios.get(`${API_URL}/supplier/${encodeURIComponent(focusedSupplier)}`);
        setSupplierOrders(res.data);
      } catch (err) { console.error(err); setSupplierOrders(null); }
      finally { setLoadingOrders(false); }
    };
    fetchOrders();
  }, [focusedSupplier]);

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-96 space-y-4">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      <p className="font-black text-slate-400 uppercase tracking-widest text-xs">{t.loading_analysis}</p>
    </div>
  );

  const months = [...new Set(data.map(d => d.month))].sort().reverse();
  const filteredData = selectedMonth === 'all' ? data : data.filter(d => d.month === selectedMonth);
  const supplierList = [...new Set(data.map(d => d.supplier))].sort();

  const ranking = _(filteredData)
    .groupBy('supplier')
    .map((entries, supplier) => ({
      supplier,
      avgScore: parseFloat(_.meanBy(entries, 'score').toFixed(1)),
      totalNC: _.sumBy(entries, 'ncLines'),
      totalOT: _.sumBy(entries, 'otLines'),
      totalLines: _.sumBy(entries, 'totalLines')
    }))
    .orderBy(['avgScore'], ['desc'])
    .value();

  const focusedPerf = focusedSupplier ? ranking.find(r => r.supplier === focusedSupplier) : null;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

      {/* HEADER commun */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-4">
        <div className="flex gap-8 items-center">
          <div className="w-20 h-20 rounded-3xl bg-indigo-600 flex items-center justify-center text-white shadow-2xl shadow-indigo-600/40 rotate-3">
            <Activity size={40} />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h2 className="text-3xl font-black tracking-tight">{lang === 'fr' ? 'Performance Fournisseurs' : 'Performance Fornitori'}</h2>
              {performanceAlerts.hasAlerts && (
                <button
                  onClick={() => setShowAlarmsModal(true)}
                  className="flex items-center gap-2 px-3 py-1 bg-rose-500 text-white text-[10px] font-black uppercase tracking-widest rounded-lg animate-pulse shadow-lg shadow-rose-500/30 hover:scale-105 transition-transform"
                >
                  <AlertTriangle size={12} />
                  {lang === 'fr' ? 'Alerte Data' : 'Allerta Dati'}
                </button>
              )}
              <span className="px-4 py-1.5 bg-indigo-100 text-indigo-600 text-[10px] font-black uppercase tracking-widest rounded-full border-2 border-indigo-200 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-pulse"></div>
                KPI LIVE
              </span>
              <button
                onClick={handleManualSync}
                disabled={isSyncing}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all shadow-lg ${isSyncing
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-white text-indigo-600 border-2 border-indigo-100 hover:border-indigo-400 hover:bg-indigo-50 active:scale-95'
                  }`}
              >
                <RefreshCw size={12} className={isSyncing ? 'animate-spin' : ''} />
                {isSyncing ? (lang === 'fr' ? 'Synchronisation...' : 'Sincronizzazione...') : (lang === 'fr' ? 'Sync M06' : 'Sincronizza M06')}
              </button>
              <span className="text-[9px] font-bold text-slate-400 uppercase">DerniÃ¨re: {lastSync}</span>
            </div>
            <p className="text-slate-500 text-lg font-medium">{lang === 'fr' ? 'Score calculé sur le taux de Non-Conformes (90%) et la ponctualité (10%).' : 'Punteggio su NC (90%) e puntualitÃ  (10%).'}</p>
          </div>
        </div>
        <div className="flex gap-4 flex-wrap">
          {/* Sélecteur fournisseur */}
          <div className="min-w-[240px]">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">{lang === 'fr' ? 'Fournisseur' : 'Fornitore'}</label>
            <select value={focusedSupplier || ''} onChange={(e) => setFocusedSupplier(e.target.value || null)}
              className="w-full h-14 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-2xl px-6 font-black text-slate-700 focus:border-indigo-600 transition-all outline-none shadow-sm">
              <option value="">{lang === 'fr' ? '”” Tous les fournisseurs ””' : '”” Tutti i fornitori ””'}</option>
              {supplierList.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          {/* Sélecteur mois (visible seulement en vue globale) */}
          {!focusedSupplier && (
            <div className="min-w-[200px]">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">{lang === 'fr' ? "Période d'analyse" : 'Periodo di analisi'}</label>
              <select value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full h-14 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-2xl px-6 font-black text-slate-700 focus:border-indigo-600 transition-all outline-none shadow-sm">
                <option value="all">{lang === 'fr' ? 'Tous les mois' : 'Tutti i mesi'}</option>
                {months.map(m => <option key={m} value={m}>{moment(m, 'YYYY-MM').format('MMMM YYYY')}</option>)}
              </select>
            </div>
          )}
        </div>
      </header>

      {/* â•â•â• VUE DÉTAIL FOURNISSEUR â•â•â• */}
      {focusedSupplier ? (
        <div className="space-y-8">
          {/* Back + KPIs */}
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
            <button onClick={() => setFocusedSupplier(null)}
              className="flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-sm rounded-2xl transition-colors">
              <ChevronLeft size={18} /> {lang === 'fr' ? 'Retour vue globale' : 'Torna alla vista globale'}
            </button>
            {(focusedPerf || supplierOrders) && (
              <div className="flex gap-4 flex-wrap">
                {[
                  {
                    label: lang === 'fr' ? 'Score de Performance' : 'Punteggio Performance',
                    val: focusedPerf?.avgScore ?? supplierOrders?.perfScore ?? '-',
                    c: 'indigo'
                  },
                  {
                    label: lang === 'fr' ? 'Total Lignes' : 'Totale Righe',
                    val: focusedPerf?.totalLines ?? supplierOrders?.nbOrders ?? '-',
                    c: 'slate',
                    onClick: () => { setShowOnlyNC(false); setShowOnlyLate(false); }
                  },
                  {
                    label: 'NC',
                    val: focusedPerf?.totalNC ?? supplierOrders?.ncCount ?? '-',
                    c: 'rose',
                    active: showOnlyNC,
                    onClick: () => { setShowOnlyNC(!showOnlyNC); setShowOnlyLate(false); }
                  },
                  {
                    label: 'RET',
                    val: supplierOrders?.lates ?? '-',
                    c: 'orange',
                    active: showOnlyLate,
                    onClick: () => { setShowOnlyLate(!showOnlyLate); setShowOnlyNC(false); }
                  },
                  {
                    label: 'OT',
                    val: focusedPerf?.totalOT ?? (supplierOrders ? supplierOrders.nbOrders - supplierOrders.lates : '-'),
                    c: 'emerald'
                  },
                ].map((kpi, i) => (
                  <div key={i}
                    onClick={kpi.onClick}
                    className={`bg-white dark:bg-slate-900 border ${kpi.active ? `border-${kpi.c}-500 ring-2 ring-${kpi.c}-500/20` : 'border-slate-100 dark:border-slate-800'} rounded-2xl px-6 py-4 shadow-sm min-w-[120px] ${kpi.onClick ? 'cursor-pointer hover:shadow-md transition-all active:scale-95' : ''}`}>
                    <p className={`text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1 group-hover:text-${kpi.c}-500 transition-colors`}>{kpi.label}</p>
                    <p className={`text-2xl font-black text-${kpi.c}-600`}>{kpi.val}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Tableau des commandes */}
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-50 dark:border-slate-800 flex flex-col xl:flex-row gap-6 xl:items-center justify-between">
              <div className="flex-1">
                <h4 className="text-xl font-black text-slate-900 dark:text-white">{focusedSupplier}</h4>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
                  {lang === 'fr' ? 'Lignes de commande' : 'Righe di ordine'}{supplierOrders?.orders ? ` — ${supplierOrders.orders.length} ${lang === 'fr' ? 'lignes' : 'righe'}` : ''}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                {/* Search Input */}
                <div className="relative w-full sm:w-80">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="text"
                    placeholder={lang === 'fr' ? 'Rechercher article, ordre...' : 'Cerca articolo, ordine...'}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full h-11 pl-12 pr-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold outline-none ring-2 ring-transparent focus:ring-indigo-500/20 transition-all"
                  />
                  {searchTerm && (
                    <button onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                      <X size={14} />
                    </button>
                  )}
                </div>

                {/* NC Toggle */}
                <button
                  onClick={() => setShowOnlyNC(!showOnlyNC)}
                  className={`flex items-center gap-2 h-11 px-5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${showOnlyNC ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}
                >
                  <AlertTriangle size={14} />
                  {lang === 'fr' ? 'Uniquement NC' : 'Solo NC'}
                </button>
              </div>

              {supplierOrders?.orders && (
                <div className="text-right hidden xl:block">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Total</p>
                  <p className="text-xl font-black text-slate-900 dark:text-white">{(_.sumBy(supplierOrders.orders, 'valeur') / 1000).toFixed(1)}k€</p>
                </div>
              )}
            </div>
            {loadingOrders ? (
              <div className="flex justify-center items-center h-48">
                <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : supplierOrders?.orders?.length > 0 ? (() => {
              const filteredOrders = supplierOrders.orders.filter(order => {
                const matchesSearch = !searchTerm ||
                  order.article?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  order.articleId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  String(order.orderNum || '').toLowerCase().includes(searchTerm.toLowerCase());

                const matchesNC = !showOnlyNC || order.hasNC;
                const matchesLate = !showOnlyLate || order.status === 'En retard';

                return matchesSearch && matchesNC && matchesLate;
              });

              return (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-400 text-[10px] font-black uppercase tracking-[0.15em]">
                        <th className="px-6 py-4">{lang === 'fr' ? 'N° Ordre' : 'N° Ordine'}</th>
                        <th className="px-6 py-4 text-center">{lang === 'fr' ? 'Riga' : 'Riga'}</th>
                        <th className="px-6 py-4">{lang === 'fr' ? 'Article' : 'Articolo'}</th>
                        <th className="px-6 py-4 text-center">{lang === 'fr' ? 'Qté' : 'Qtà'}</th>
                        <th className="px-6 py-4 text-center">{lang === 'fr' ? 'Date Req.' : 'Data Rich.'}</th>
                        <th className="px-6 py-4 text-center">{lang === 'fr' ? 'Date Conf.' : 'Data Conf.'}</th>
                        <th className="px-6 py-4 text-center">{lang === 'fr' ? 'Retard' : 'Ritardo'}</th>
                        <th className="px-6 py-4 text-center">Status</th>
                        <th className="px-6 py-4 text-center">NC</th>
                        <th className="px-6 py-4 text-right pr-8">{lang === 'fr' ? 'Valeur (€)' : 'Valore (€)'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                      {filteredOrders.length > 0 ? filteredOrders.map((order, i) => {
                        const isLate = order.status === 'En retard';
                        const isEarly = order.status === 'En avance';
                        const statusColor = isLate
                          ? 'text-rose-600 bg-rose-50 border-rose-100'
                          : isEarly
                            ? 'text-indigo-600 bg-indigo-50 border-indigo-100'
                            : 'text-emerald-600 bg-emerald-50 border-emerald-100';
                        return (
                          <tr key={i} className={`hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${isLate ? 'border-l-4 border-rose-400' : order.hasNC ? 'border-l-4 border-orange-400' : ''}`}>
                            <td className="px-6 py-4 font-black text-slate-700 dark:text-slate-300 font-mono text-xs">{order.orderNum || '—'}</td>
                            <td className="px-6 py-4 text-center font-mono text-slate-500 text-xs">{order.orderLine || '—'}</td>
                            <td className="px-6 py-4 max-w-[220px]">
                              <p className="font-bold text-slate-800 dark:text-slate-100 truncate">{order.article}</p>
                              <p className="text-[9px] text-slate-400 font-mono mt-0.5">{order.articleId}</p>
                            </td>
                            <td className="px-6 py-4 text-center font-bold text-slate-600">{order.qte}</td>
                            <td className="px-6 py-4 text-center font-mono text-slate-500">{order.dateRequest ? moment(order.dateRequest).format('DD/MM/YY') : '—'}</td>
                            <td className="px-6 py-4 text-center font-mono text-slate-500">{order.dateConfirm ? moment(order.dateConfirm).format('DD/MM/YY') : <span className="text-amber-500 font-black">—</span>}</td>
                            <td className="px-6 py-4 text-center">{order.delay > 0 ? <span className="font-black text-rose-500">+{order.delay}j</span> : <span className="text-slate-300">—</span>}</td>
                            <td className="px-6 py-4 text-center">
                              <span className={`px-3 py-1 rounded-xl font-black text-[10px] border ${statusColor}`}>{order.status}</span>
                            </td>
                            <td className="px-6 py-4 text-center">
                              {order.hasNC
                                ? <span className="px-2.5 py-1 rounded-lg font-black text-[10px] bg-orange-100 text-orange-600 border border-orange-200">NC</span>
                                : <span className="text-slate-200 text-xs">—</span>}
                            </td>
                            <td className="px-6 py-4 text-right pr-8 font-black text-slate-800 dark:text-white">
                              {order.valeur?.toLocaleString('fr-FR', { minimumFractionDigits: 0 })} €
                            </td>
                          </tr>
                        );
                      }) : (
                        <tr>
                          <td colSpan={10} className="px-6 py-12 text-center text-slate-400 font-black uppercase tracking-widest text-[10px]">
                            {lang === 'fr' ? 'Aucun résultat correspondant.' : 'Nessun risultato corrispondente.'}
                          </td>
                        </tr>
                      )}
                    </tbody>
                    {filteredOrders.length > 0 && (
                      <tfoot>
                        <tr className="bg-slate-50 dark:bg-slate-800 font-black text-slate-700 border-t-2 border-slate-100 dark:border-slate-700">
                          <td colSpan={7} className="px-6 py-5 text-[10px] uppercase tracking-widest">
                            {filteredOrders.length} {lang === 'fr' ? 'résultats' : 'risultati'}
                          </td>
                          <td className="px-6 py-5 text-center">
                            <span className="text-rose-500 font-black">{filteredOrders.filter(o => o.status === 'En retard').length} {lang === 'fr' ? 'ret.' : 'ritardi'}</span>
                          </td>
                          <td className="px-6 py-5 text-center">
                            <span className="text-orange-500 font-black">{filteredOrders.filter(o => o.hasNC).length} NC</span>
                          </td>
                          <td className="px-6 py-5 text-right pr-8 text-lg">
                            {(_.sumBy(filteredOrders, 'valeur') / 1000).toFixed(1)}k €
                          </td>
                        </tr>
                      </tfoot>
                    )}
                  </table>
                </div>
              );
            })() : (
              <div className="flex justify-center items-center h-48 text-slate-400 font-black text-sm uppercase">
                {lang === 'fr' ? 'Aucune commande trouvée.' : 'Nessun ordine trovato.'}
              </div>
            )}
          </div>

          {/* â• â• â•  TABLEAU DES NC INDÉPENDANT (DEMANDÉ) â• â• â•  */}
          {supplierOrders?.rncLines && supplierOrders.rncLines.length > 0 && (
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border-2 border-rose-100 dark:border-rose-900/30 shadow-xl shadow-rose-500/5 overflow-hidden">
              <div className="p-8 border-b border-rose-50 dark:border-rose-900/20 bg-rose-50/30">
                <div className="flex items-center gap-4">
                  <div className="bg-rose-500 text-white p-2 rounded-xl"><AlertTriangle size={20} /></div>
                  <div>
                    <h4 className="text-xl font-black text-rose-900 dark:text-rose-100">{lang === 'fr' ? 'Détails des Non-Conformités (RNC)' : 'Dettagli Non ConformitÃ  (RNC)'}</h4>
                    <p className="text-[10px] font-black text-rose-400 uppercase tracking-widest mt-1">Données extraites du dossier M06</p>
                  </div>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-rose-50/50 dark:bg-rose-900/20 text-rose-600 font-black uppercase tracking-[0.2em] text-[10px]">
                      <th className="px-8 py-5">N° Ordre</th>
                      <th className="px-8 py-5 text-center">Riga</th>
                      <th className="px-8 py-5">Articolo</th>
                      <th className="px-8 py-5">Fornitore</th>
                      <th className="px-8 py-5 text-center">Date RNC</th>
                      <th className="px-8 py-5 text-center">Q. Ord</th>
                      <th className="px-8 py-5 text-center">Q. Scart</th>
                      <th className="px-8 py-5 text-right pr-8">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rose-50 dark:divide-rose-900/10">
                    {supplierOrders.rncLines.map((nc, idx) => (
                      <tr key={idx} className="hover:bg-rose-50/30 transition-colors">
                        <td className="px-8 py-5 font-mono font-black text-rose-700 dark:text-rose-300">
                          #{nc.orderNum || 'N/A'}
                        </td>
                        <td className="px-8 py-5 text-center font-bold text-slate-400 font-mono">
                          {nc.orderLine || '—'}
                        </td>
                        <td className="px-8 py-5 min-w-[200px]">
                          <p className="font-black text-slate-800 dark:text-slate-100 text-[10px] uppercase truncate" title={nc.articleDesc}>
                            {nc.articleDesc || '—'}
                          </p>
                        </td>
                        <td className="px-8 py-5">
                          <p className="font-black text-slate-700 dark:text-slate-200 uppercase text-[10px]">{nc.supplier}</p>
                        </td>
                        <td className="px-8 py-5 text-center font-bold text-slate-500">{nc.date ? moment(nc.date).format('DD/MM/YYYY') : '-'}</td>
                        <td className="px-8 py-5 text-center font-black text-indigo-600">{nc.qteOrd || '—'}</td>
                        <td className="px-8 py-5 text-center font-black text-rose-600">{nc.qteScart || '—'}</td>
                        <td className="px-8 py-5 text-right pr-8">
                          <span className="px-3 py-1 bg-rose-100 text-rose-600 rounded-lg text-[9px] font-black uppercase tracking-widest border border-rose-200">NON CONFORME</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      ) : (
        /* â•â•â• VUE GLOBALE â•â•â• */
        <>
          {/* Top 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ranking.slice(0, 3).map((item, idx) => (
              <div key={idx}
                onClick={() => setFocusedSupplier(item.supplier)}
                className="relative bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border-2 border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden group cursor-pointer hover:-translate-y-1 transition-transform">
                <div className={`absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 rounded-full opacity-5 group-hover:scale-110 transition-transform ${idx === 0 ? 'bg-emerald-500' : idx === 1 ? 'bg-blue-500' : 'bg-amber-500'}`}></div>
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl text-white shadow-lg ${idx === 0 ? 'bg-emerald-500 shadow-emerald-500/30' : idx === 1 ? 'bg-blue-500 shadow-blue-500/30' : 'bg-amber-500 shadow-amber-500/30'}`}>
                    {idx + 1}
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Score Moyen</p>
                    <p className={`text-4xl font-black ${item.avgScore > 80 ? 'text-emerald-500' : 'text-amber-500'}`}>{item.avgScore}</p>
                  </div>
                </div>
                <h4 className="text-xl font-black text-slate-900 dark:text-white mb-2 truncate group-hover:text-indigo-600 transition-colors">{item.supplier}</h4>
                <div className="flex gap-4 text-[10px] font-black uppercase text-slate-400">
                  <span className="flex items-center gap-1"><Package size={12} className="text-indigo-500" /> {item.totalLines} {lang === 'fr' ? 'Lignes' : 'Righe'}</span>
                  <span className="flex items-center gap-1"><AlertCircle size={12} className="text-rose-500" /> {item.totalNC} NC</span>
                </div>
                <p className="text-[9px] text-indigo-400 font-black mt-3 uppercase tracking-widest">{lang === 'fr' ? 'Voir les commandes â†’' : 'Vedi gli ordini â†’'}</p>
              </div>
            ))}
          </div>

          {/* Chart + Info */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm">
              <div className="mb-10">
                <h4 className="font-black text-2xl mb-1">{lang === 'fr' ? 'Distribution des Scores' : 'Distribuzione dei Punteggi'}</h4>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{selectedMonth === 'all' ? 'Toutes périodes' : moment(selectedMonth, 'YYYY-MM').format('MMMM YYYY')}</p>
              </div>
              <div className="h-96 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: lang === 'fr' ? 'Excellent (>90)' : 'Eccellente (>90)', value: ranking.filter(r => r.avgScore > 90).length, color: '#10b981' },
                        { name: lang === 'fr' ? 'Bon (80-90)' : 'Buono (80-90)', value: ranking.filter(r => r.avgScore > 80 && r.avgScore <= 90).length, color: '#6366f1' },
                        { name: lang === 'fr' ? 'À améliorer (<80)' : 'Da migliorare (<80)', value: ranking.filter(r => r.avgScore <= 80).length, color: '#f59e0b' }
                      ].filter(d => d.value > 0)}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {[
                        { name: 'Excellent', color: '#10b981' },
                        { name: 'Bon', color: '#6366f1' },
                        { name: 'À améliorer', color: '#f59e0b' }
                      ].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.1)', padding: '20px' }}
                      itemStyle={{ fontWeight: 800 }}
                    />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="bg-gradient-to-br from-indigo-700 to-indigo-900 p-8 rounded-[2.5rem] text-white flex flex-col justify-between shadow-2xl relative overflow-hidden group">
              <Activity className="absolute -right-12 -top-12 opacity-10 group-hover:rotate-12 transition-transform duration-700" size={240} />
              <div className="relative z-10">
                <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 border border-white/10"><CheckCircle2 size={32} /></div>
                <h4 className="text-2xl font-black mb-6">Formule de Performance</h4>
                <div className="space-y-6">
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                    <p className="text-[10px] uppercase font-black tracking-widest text-indigo-200 mb-2">Structure du Score</p>
                    <p className="font-mono text-lg font-black">90% · Qualité (NC)</p>
                    <p className="font-mono text-lg font-black">10% · Ponctualité (OT)</p>
                  </div>
                  <p className="text-sm font-medium leading-relaxed italic opacity-80">"Le score récompense la zéro-défaut. Une seule NC impacte fortement la note mensuelle."</p>
                </div>
              </div>
              <div className="pt-8 relative z-10">
                <div className="flex justify-between items-center bg-white/10 px-6 py-4 rounded-2xl border border-white/10">
                  <span className="text-[10px] font-black uppercase tracking-widest">Total Analysé</span>
                  <span className="text-xl font-black">{ranking.length} {lang === 'fr' ? 'Fournisseurs' : 'Fornitori'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Ranking Table */}
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden text-xs">
            <div className="p-8 border-b border-slate-50 dark:border-slate-800">
              <h4 className="text-xl font-black tracking-tight">{lang === 'fr' ? 'Classement Global Détaillé' : 'Classifica Globale Dettagliata'}</h4>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{lang === 'fr' ? 'Cliquer sur une ligne pour voir les commandes' : 'Clicca su una riga per vedere gli ordini'}</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                    <th className="px-8 py-5">Rang</th>
                    <th className="px-8 py-5">Fournisseur</th>
                    <th className="px-8 py-5 text-center">Volume</th>
                    <th className="px-8 py-5 text-center">NC</th>
                    <th className="px-8 py-5 text-center">OT %</th>
                    <th className="px-8 py-5 text-right pr-12">Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                  {ranking.map((row, i) => (
                    <tr key={i} className="hover:bg-indigo-50 dark:hover:bg-slate-800 transition-colors cursor-pointer group"
                      onClick={() => setFocusedSupplier(row.supplier)}>
                      <td className="px-8 py-5 font-black text-slate-400 text-sm">#{i + 1}</td>
                      <td className="px-8 py-5">
                        <p className="font-black text-slate-900 dark:text-white text-sm group-hover:text-indigo-600 transition-colors">{row.supplier}</p>
                        <p className="text-[9px] uppercase font-black text-slate-400 tracking-widest mt-0.5 group-hover:text-indigo-400">{lang === 'fr' ? 'Voir les commandes â†’' : 'Vedi gli ordini â†’'}</p>
                      </td>
                      <td className="px-8 py-5 text-center font-bold text-slate-500">{row.totalLines}</td>
                      <td className="px-8 py-5 text-center font-black text-rose-500">{row.totalNC}</td>
                      <td className="px-8 py-5 text-center font-black text-emerald-500">{Math.round((row.totalOT / row.totalLines) * 100)}%</td>
                      <td className="px-8 py-5 text-right pr-12">
                        <span className={`inline-block px-4 py-2 rounded-xl font-black text-lg ${row.avgScore > 90 ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : row.avgScore > 80 ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' : 'bg-amber-50 text-amber-600 border border-amber-100'}`}>
                          {row.avgScore}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>


          {/* 🔍 SECTION RECHERCHE GLOBALE & NC (DEMANDÉ) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20 mt-12">
            {/* Colonne Recherche */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-md">
                <div className="flex items-center gap-4 mb-8">
                  <div className="bg-indigo-50 dark:bg-indigo-900/30 p-3 rounded-2xl text-indigo-600">
                    <Search size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-slate-900 dark:text-white">Recherche Globale d'Ordres</h4>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Saisir N° Ordre, Code Article ou Nom Fournisseur</p>
                  </div>
                </div>

                <div className="relative mb-8">
                  <input
                    type="text"
                    placeholder="Ex: 2400785..."
                    value={globalSearchQuery}
                    onChange={(e) => setGlobalSearchQuery(e.target.value)}
                    className="w-full h-16 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-indigo-500 rounded-3xl px-8 font-bold text-lg outline-none transition-all shadow-inner"
                  />
                  {globalSearchQuery && (
                    <button
                      onClick={() => setGlobalSearchQuery('')}
                      className="absolute right-14 top-1/2 -translate-y-1/2 text-slate-400 hover:text-rose-500 transition-colors"
                    >
                      <X size={20} />
                    </button>
                  )}
                  {searchingGlobal && (
                    <div className="absolute right-6 top-1/2 -translate-y-1/2">
                      <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  )}
                </div>

                {globalSearchResults.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-[11px]">
                      <thead>
                        <tr className="text-slate-400 font-black uppercase tracking-widest border-b border-slate-50 dark:border-slate-800">
                          <th className="pb-4 pr-4">Ordre</th>
                          <th className="pb-4 pr-4">Fournisseur</th>
                          <th className="pb-4 pr-4">Article</th>
                          <th className="pb-4 text-center pr-4">Statut</th>
                          <th className="pb-4 text-center pr-4">NC</th>
                          <th className="pb-4 text-right">Valeur</th>
                        </tr>
                      </thead>
                      <tbody>
                        {globalSearchResults.map((res, i) => (
                          <tr key={i} className="border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50/50 transition-colors cursor-pointer group"
                            onClick={() => setFocusedSupplier(res.fournisseur)}>
                            <td className="py-4 pr-4 font-black text-slate-700 dark:text-slate-300">
                              <span className="text-indigo-600 group-hover:underline">#{res.orderNum}</span>
                              <span className="text-slate-400 ml-1">· {res.orderLine}</span>
                            </td>
                            <td className="py-4 pr-4 font-bold max-w-[120px] truncate">{res.fournisseur}</td>
                            <td className="py-4 pr-4">
                              <p className="font-bold truncate max-w-[180px]">{res.article}</p>
                              <p className="text-[9px] text-slate-400 font-mono italic">{res.articleId}</p>
                            </td>
                            <td className="py-4 pr-4 text-center">
                              <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase border ${res.status === 'En retard' ? 'border-rose-100 bg-rose-50 text-rose-500' : 'border-emerald-100 bg-emerald-50 text-emerald-500'}`}>
                                {res.status}
                              </span>
                            </td>
                            <td className="py-4 pr-4 text-center">
                              {res.hasNC && (
                                <span className="w-5 h-5 bg-orange-500 text-white rounded-md flex items-center justify-center font-black mx-auto shadow-sm">!</span>
                              )}
                            </td>
                            <td className="py-4 font-black text-right text-slate-800 dark:text-white">
                              {res.valeur.toLocaleString()} €
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : globalSearchQuery.length >= 2 && !searchingGlobal ? (
                  <div className="py-12 text-center text-slate-400 font-black uppercase tracking-widest text-xs">
                    Aucun résultat pour cette recherche
                  </div>
                ) : (
                  <div className="py-12 flex flex-col items-center justify-center opacity-30 grayscale group">
                    <Package size={48} className="text-slate-300 group-hover:scale-110 transition-transform duration-500" />
                    <p className="mt-4 font-black uppercase tracking-widest text-[10px]">Utilisez le champ ci-dessus pour chercher par article ou ordre</p>
                  </div>
                )}
              </div>
            </div>

            {/* Colonne "Les 3 Lignes NC" */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-rose-500 to-rose-600 p-8 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden h-full">
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-8">
                    <AlertTriangle size={24} className="text-rose-100" />
                    <h4 className="text-xl font-black">Points de Non-Conformité</h4>
                  </div>

                  <p className="text-xs font-black text-rose-100 uppercase tracking-widest mb-6 border-b border-white/20 pb-2">
                    {lang === 'fr' ? 'Dernières NC détectées' : 'Ultime NC rilevate'}
                  </p>

                  <div className="space-y-4">
                    {latestNCs.length > 0 ? latestNCs.map((nc, idx) => (
                      <div key={idx}
                        onClick={() => setFocusedSupplier(nc.fournisseur)}
                        className="bg-white/10 hover:bg-white/20 p-5 rounded-2xl border border-white/10 cursor-pointer transition-all group scale-100 active:scale-95">
                        <div className="flex justify-between items-start mb-3">
                          <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-mono">#{nc.orderNum}</span>
                          <span className="text-[10px] font-black opacity-60">{moment(nc.dateRequest).format('DD/MM/YY')}</span>
                        </div>
                        <p className="font-black text-sm mb-1 truncate group-hover:text-rose-100 transition-colors uppercase">{nc.fournisseur}</p>
                        <p className="text-[10px] font-medium opacity-80 truncate">{nc.article}</p>
                        <div className="flex items-center gap-1 mt-3">
                          <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></div>
                          <span className="text-[9px] font-black uppercase tracking-widest text-amber-200">Non Conforme</span>
                        </div>
                      </div>
                    )) : (
                      <div className="text-center py-10 text-white/40 font-black uppercase text-[10px] tracking-widest">
                        Aucune NC à afficher
                      </div>
                    )}
                  </div>

                  {latestNCs.length > 0 && (
                    <div className="mt-8 pt-6 border-t border-white/10">
                      <p className="text-[9px] font-black uppercase tracking-widest opacity-60 leading-relaxed italic">
                        Le score de performance est impacté à 90% par ces lignes NC.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* MODAL ALERTE DATA (ORPHELINS RNC) */}
      {showAlarmsModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800 animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-50 dark:border-slate-800 bg-rose-50/50 dark:bg-rose-900/20 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="bg-rose-500 text-white p-3 rounded-2xl"><AlertTriangle size={24} /></div>
                <div>
                  <h3 className="text-xl font-black text-rose-900 dark:text-rose-100 italic">Anomalies de Correspondance</h3>
                  <p className="text-[10px] font-black text-rose-400 uppercase tracking-widest mt-1">Fournisseurs RNC absents du système</p>
                </div>
              </div>
              <button onClick={() => setShowAlarmsModal(false)} className="bg-white dark:bg-slate-800 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="p-8">
              <p className="text-sm text-slate-500 font-medium mb-6 leading-relaxed">
                Les fournisseurs suivants ont été trouvés dans le fichier <span className="font-black text-rose-600">extraction M06</span> mais leur nom ne correspond à aucune commande enregistrée. Veuillez corriger l'orthographe dans le fichier Excel source.
              </p>
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {performanceAlerts?.orphanSuppliers?.map((s, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800/50 group">
                    <span className="font-black text-slate-700 dark:text-slate-200 uppercase text-xs truncate max-w-[280px]">{s}</span>
                    <span className="px-2 py-1 bg-amber-100 text-amber-600 rounded-lg text-[9px] font-black opacity-0 group-hover:opacity-100 transition-opacity uppercase">À CORRIGER</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setShowAlarmsModal(false)}
                className="w-full mt-8 h-14 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-black rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-lg"
              >
                OK, J'AI COMPRIS
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


export default function App() {
  const [lang, setLang] = useState('fr');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedSupplier, setSelectedSupplier] = useState('all');
  const [summary, setSummary] = useState(null);
  const [suppliers, setSuppliers] = useState([]);
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("Fetching from:", API_URL);
        const [sumRes, supRes, itemRes] = await Promise.all([
          axios.get(`${API_URL}/summary`),
          axios.get(`${API_URL}/suppliers`),
          axios.get(`${API_URL}/items`)
        ]);
        setSummary(sumRes.data);
        setSuppliers(supRes.data);
        setItems(itemRes.data);
      } catch (err) {
        console.error("Error fetching initial data:", err);
        setError(`Erreur de connexion au serveur (${API_URL}). Vérifiez que le backend est lancé sur le port 5401.`);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="flex min-h-screen bg-[#f8fafc] dark:bg-[#0f172a] text-slate-900 dark:text-slate-100 font-display selection:bg-primary/20 selection:text-primary">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} lang={lang} setLang={setLang} />
      <main className="ml-56 flex-1 p-3 overflow-x-hidden">
        <div className="max-w-[1400px] mx-auto min-h-screen">
          {error && (
            <div className="mb-10 p-8 bg-rose-100 border-2 border-rose-200 text-rose-700 rounded-[2.5rem] flex items-center gap-6 animate-bounce">
              <AlertCircle size={32} />
              <div>
                <p className="font-black text-xl">{translations[lang].sync_problem}</p>
                <p className="font-bold opacity-80">{translations[lang].sync_error_details}</p>
              </div>
            </div>
          )}
          {activeTab === 'dashboard' && <Dashboard summary={summary} lang={lang} />}
          {activeTab === 'supplier_analysis' && <SupplierAnalysis suppliers={suppliers} items={items} lang={lang} />}
          {activeTab === 'supplier_sheet' && <SupplierSheet suppliers={suppliers} lang={lang} selected={selectedSupplier} setSelected={setSelectedSupplier} />}
          {activeTab === 'confirmations' && <ConfirmationControl lang={lang} />}
          {activeTab === 'delays' && <DelaysAnalysis suppliers={suppliers} lang={lang} />}
          {activeTab === 'items' && <ItemsAnalysis items={items} lang={lang} />}
          {activeTab === 'performance' && <SupplierPerformance lang={lang} setActiveTab={setActiveTab} setSelectedSupplier={setSelectedSupplier} />}
        </div>
        <footer className="mt-20 py-10 border-t border-slate-100 dark:border-slate-800 text-center">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest italic">
            Â© 2026 Acquisto Pro ”” Benozzi Ecosystem. {translations[lang].footer_tagline}
          </p>
        </footer>
      </main>
    </div>
  );
}
