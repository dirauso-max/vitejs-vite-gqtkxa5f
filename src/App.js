import React, { useState, useEffect, useMemo } from 'react';
import { Search, Plus, Trash2, Download, Calendar, Users, DollarSign, Clock, AlertTriangle, BarChart3, Target, Activity } from 'lucide-react';
import './App.css';
const BusinessTravelManager = () => {
  // Existing trips state
  const [trips, setTrips] = useState([
    {
      id: 1,
      employee: 'Marco Rossi',
      destination: 'Milano',
      departureDate: '2024-12-15',
      returnDate: '2024-12-17',
      project: 'Meeting Cliente Alpha',
      estimatedCost: 450,
      status: 'Pianificata',
      notes: 'Presentazione nuovo prodotto'
    },
    {
      id: 2,
      employee: 'Laura Bianchi',
      destination: 'Roma',
      departureDate: '2024-12-10',
      returnDate: '2024-12-12',
      project: 'Conferenza Tech 2024',
      estimatedCost: 320,
      status: 'In corso',
      notes: 'Formazione team'
    },
    {
      id: 3,
      employee: 'Giuseppe Verde',
      destination: 'Napoli',
      departureDate: '2024-11-25',
      returnDate: '2024-11-27',
      project: 'Audit Filiale Sud',
      estimatedCost: 280,
      status: 'Completata',
      notes: 'Controllo qualità processi'
    }
  ]);
  // New states for Giornate Cappate
  const [cappedDaysThemes, setCappedDaysThemes] = useState([
    {
      id: 1,
      name: 'Formazione',
      budgetDays: 50,
      usedDays: 12,
      responsible: 'Laura Bianchi',
      status: 'Attivo',
      notes: 'Formazione team su nuove tecnologie'
    },
    {
      id: 2,
      name: 'Migrazione Dati',
      budgetDays: 80,
      usedDays: 65,
      responsible: 'Marco Rossi',
      status: 'Attivo',
      notes: 'Migrazione database legacy'
    },
    {
      id: 3,
      name: 'Test ed Integration',
      budgetDays: 60,
      usedDays: 45,
      responsible: 'Giuseppe Verde',
      status: 'Attivo',
      notes: 'Testing sistema integrato'
    },
    {
      id: 4,
      name: 'Ruoli e Profili',
      budgetDays: 30,
      usedDays: 28,
      responsible: 'Laura Bianchi',
      status: 'Attivo',
      notes: 'Configurazione profili utente'
    },
    {
      id: 5,
      name: 'Basis',
      budgetDays: 40,
      usedDays: 15,
      responsible: 'Marco Rossi',
      status: 'Attivo',
      notes: 'Configurazione sistema base'
    },
    {
      id: 6,
      name: 'Project Management',
      budgetDays: 35,
      usedDays: 20,
      responsible: 'Giuseppe Verde',
      status: 'Attivo',
      notes: 'Coordinamento attività'
    },
    {
      id: 7,
      name: 'Cut Over',
      budgetDays: 25,
      usedDays: 5,
      responsible: 'Laura Bianchi',
      status: 'In Pausa',
      notes: 'Go-live sistema'
    }
  ]);
  const [dailyUsage, setDailyUsage] = useState([
    {
      id: 1,
      date: '2024-12-01',
      employee: 'Marco Rossi',
      theme: 'Migrazione Dati',
      hours: 8,
      days: 1,
      description: 'Analisi struttura database legacy',
      milestone: 'MS1 - Analisi Preliminare',
      note: 'Completata mappatura tabelle principali e identificate dipendenze critiche per la migrazione'
    },
    {
      id: 2,
      date: '2024-12-02',
      employee: 'Laura Bianchi',
      theme: 'Formazione',
      hours: 6,
      days: 0.75,
      description: 'Workshop React Advanced',
      milestone: 'MS2 - Formazione Tecnica',
      note: 'Sessione su hooks avanzati e context API. Team ha mostrato buona comprensione degli argomenti trattati'
    },
    {
      id: 3,
      date: '2024-12-03',
      employee: 'Giuseppe Verde',
      theme: 'Test ed Integration',
      hours: 8,
      days: 1,
      description: 'Test end-to-end workflow',
      milestone: 'MS3 - Test Sistema',
      note: 'Eseguiti test automatizzati per i flussi principali. Riscontrati 3 bug minori già documentati per risoluzione'
    }
  ]);
  const [activeTab, setActiveTab] = useState('trasferte');
  const [filters, setFilters] = useState({
    status: 'Tutti',
    employee: 'Tutti',
    search: '',
    theme: 'Tutti',
    dateFrom: '',
    dateTo: ''
  });
  const [selectedRows, setSelectedRows] = useState(new Set());
  const [selectedUsageRows, setSelectedUsageRows] = useState(new Set());
  // Load data from localStorage
  useEffect(() => {
    const savedTrips = localStorage.getItem('businessTrips');
    const savedThemes = localStorage.getItem('cappedDaysThemes');
    const savedUsage = localStorage.getItem('dailyUsage');
    
    if (savedTrips) {
      try {
        setTrips(JSON.parse(savedTrips));
      } catch (e) {
        console.error('Error loading saved trips:', e);
      }
    }
    
    if (savedThemes) {
      try {
        setCappedDaysThemes(JSON.parse(savedThemes));
      } catch (e) {
        console.error('Error loading saved themes:', e);
      }
    }
    
    if (savedUsage) {
      try {
        setDailyUsage(JSON.parse(savedUsage));
      } catch (e) {
        console.error('Error loading saved usage:', e);
      }
    }
  }, []);
  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem('businessTrips', JSON.stringify(trips));
  }, [trips]);
  useEffect(() => {
    localStorage.setItem('cappedDaysThemes', JSON.stringify(cappedDaysThemes));
  }, [cappedDaysThemes]);
  useEffect(() => {
    localStorage.setItem('dailyUsage', JSON.stringify(dailyUsage));
  }, [dailyUsage]);
  // Existing functions for trips
  const calculateDays = (departure, returnDate) => {
    if (!departure || !returnDate) return 0;
    const start = new Date(departure);
    const end = new Date(returnDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };
  const addNewTrip = () => {
    const newTrip = {
      id: Date.now(),
      employee: '',
      destination: '',
      departureDate: '',
      returnDate: '',
      project: '',
      estimatedCost: 0,
      status: 'Pianificata',
      notes: ''
    };
    setTrips([...trips, newTrip]);
  };
  const deleteSelectedTrips = () => {
    setTrips(trips.filter(trip => !selectedRows.has(trip.id)));
    setSelectedRows(new Set());
  };
  const updateTrip = (id, field, value) => {
    setTrips(trips.map(trip => 
      trip.id === id ? { ...trip, [field]: value } : trip
    ));
  };
  // New functions for capped days
  const updateTheme = (id, field, value) => {
    setCappedDaysThemes(cappedDaysThemes.map(theme => 
      theme.id === id ? { ...theme, [field]: value } : theme
    ));
  };
  const addNewUsage = () => {
    const newUsage = {
      id: Date.now(),
      date: '',
      employee: '',
      theme: '',
      hours: 0,
      days: 0,
      description: '',
      milestone: '',
      note: ''
    };
    setDailyUsage([...dailyUsage, newUsage]);
  };
  const updateUsage = (id, field, value) => {
    setDailyUsage(dailyUsage.map(usage => {
      if (usage.id === id) {
        const updated = { ...usage, [field]: value };
        // Auto-calculate days when hours change
        if (field === 'hours') {
          updated.days = value / 8; // Assuming 8 hours = 1 day
        }
        // Auto-calculate hours when days change
        if (field === 'days') {
          updated.hours = value * 8;
        }
        return updated;
      }
      return usage;
    }));
  };
  const deleteSelectedUsage = () => {
    setDailyUsage(dailyUsage.filter(usage => !selectedUsageRows.has(usage.id)));
    setSelectedUsageRows(new Set());
  };
  // Calculate used days for each theme based on daily usage
  const calculateUsedDaysForTheme = (themeName) => {
    return dailyUsage
      .filter(usage => usage.theme === themeName)
      .reduce((total, usage) => total + (usage.days || 0), 0);
  };
  // Update used days in themes based on daily usage
  const updatedThemes = useMemo(() => {
    return cappedDaysThemes.map(theme => ({
      ...theme,
      usedDays: calculateUsedDaysForTheme(theme.name)
    }));
  }, [cappedDaysThemes, dailyUsage]);
  const getRemainingDays = (theme) => {
    return Math.max(0, theme.budgetDays - theme.usedDays);
  };
  const getCriticalityColor = (theme) => {
    const remaining = getRemainingDays(theme);
    const percentage = (remaining / theme.budgetDays) * 100;
    
    if (percentage > 50) return 'bg-green-500';
    if (percentage > 20) return 'bg-yellow-500';
    return 'bg-red-500';
  };
  const getCriticalityLevel = (theme) => {
    const remaining = getRemainingDays(theme);
    const percentage = (remaining / theme.budgetDays) * 100;
    
    if (percentage > 50) return 'safe';
    if (percentage > 20) return 'warning';
    return 'critical';
  };
  // Toggle row selection functions
  const toggleRowSelection = (id) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedRows(newSelected);
  };
  const toggleUsageRowSelection = (id) => {
    const newSelected = new Set(selectedUsageRows);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedUsageRows(newSelected);
  };
  // Export functions
  const exportTripsToCSV = () => {
    const headers = ['Nome Dipendente', 'Destinazione', 'Data Partenza', 'Data Ritorno', 'Giorni', 'Motivo/Progetto', 'Costo (€)', 'Stato', 'Note'];
    const csvContent = [
      headers.join(','),
      ...filteredTrips.map(trip => [
        trip.employee,
        trip.destination,
        trip.departureDate,
        trip.returnDate,
        calculateDays(trip.departureDate, trip.returnDate),
        trip.project,
        trip.estimatedCost,
        trip.status,
        trip.notes
      ].join(','))
    ].join('\n');
    downloadCSV(csvContent, 'trasferte_aziendali.csv');
  };
  const exportThemesToCSV = () => {
    const headers = ['Nome Tema', 'Budget Giorni', 'Giorni Utilizzati', 'Giorni Rimanenti', 'Responsabile', 'Stato', 'Note'];
    const csvContent = [
      headers.join(','),
      ...updatedThemes.map(theme => [
        theme.name,
        theme.budgetDays,
        theme.usedDays,
        getRemainingDays(theme),
        theme.responsible,
        theme.status,
        theme.notes
      ].join(','))
    ].join('\n');
    downloadCSV(csvContent, 'giornate_cappate_temi.csv');
  };
  const exportUsageToCSV = () => {
    const headers = ['Data', 'Dipendente', 'Tema', 'Ore', 'Giorni', 'Descrizione', 'Milestone', 'Note'];
    const csvContent = [
      headers.join(','),
      ...filteredUsage.map(usage => [
        usage.date,
        usage.employee,
        usage.theme,
        usage.hours,
        usage.days,
        usage.description,
        usage.milestone,
        usage.note || ''
      ].join(','))
    ].join('\n');
    downloadCSV(csvContent, 'utilizzo_giornaliero.csv');
  };
  const downloadCSV = (csvContent, filename) => {
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  };
  // Filter logic
  const filteredTrips = useMemo(() => {
    return trips.filter(trip => {
      const matchesStatus = filters.status === 'Tutti' || trip.status === filters.status;
      const matchesEmployee = filters.employee === 'Tutti' || trip.employee === filters.employee;
      const matchesSearch = !filters.search || 
        Object.values(trip).some(value => 
          value.toString().toLowerCase().includes(filters.search.toLowerCase())
        );
      return matchesStatus && matchesEmployee && matchesSearch;
    });
  }, [trips, filters]);
  const filteredThemes = useMemo(() => {
    return updatedThemes.filter(theme => {
      const matchesStatus = filters.status === 'Tutti' || theme.status === filters.status;
      const matchesEmployee = filters.employee === 'Tutti' || theme.responsible === filters.employee;
      const matchesSearch = !filters.search || 
        Object.values(theme).some(value => 
          value.toString().toLowerCase().includes(filters.search.toLowerCase())
        );
      return matchesStatus && matchesEmployee && matchesSearch;
    });
  }, [updatedThemes, filters]);
  const filteredUsage = useMemo(() => {
    return dailyUsage.filter(usage => {
      const matchesEmployee = filters.employee === 'Tutti' || usage.employee === filters.employee;
      const matchesTheme = filters.theme === 'Tutti' || usage.theme === filters.theme;
      const matchesDateFrom = !filters.dateFrom || usage.date >= filters.dateFrom;
      const matchesDateTo = !filters.dateTo || usage.date <= filters.dateTo;
      const matchesSearch = !filters.search || 
        Object.values(usage).some(value => 
          value.toString().toLowerCase().includes(filters.search.toLowerCase())
        );
      return matchesEmployee && matchesTheme && matchesDateFrom && matchesDateTo && matchesSearch;
    });
  }, [dailyUsage, filters]);
  // Statistics calculations
  const tripStats = useMemo(() => {
    const totalCost = trips.reduce((sum, trip) => sum + (trip.estimatedCost || 0), 0);
    const totalDays = trips.reduce((sum, trip) => 
      sum + calculateDays(trip.departureDate, trip.returnDate), 0);
    
    const statusCounts = trips.reduce((acc, trip) => {
      acc[trip.status] = (acc[trip.status] || 0) + 1;
      return acc;
    }, {});
    const employeeDays = trips.reduce((acc, trip) => {
      if (trip.employee) {
        acc[trip.employee] = (acc[trip.employee] || 0) + 
          calculateDays(trip.departureDate, trip.returnDate);
      }
      return acc;
    }, {});
    const upcomingTrips = trips.filter(trip => 
      new Date(trip.departureDate) > new Date() && trip.status === 'Pianificata'
    ).length;
    return {
      totalCost,
      totalDays,
      statusCounts,
      employeeDays,
      upcomingTrips
    };
  }, [trips]);
  const cappedDaysStats = useMemo(() => {
    const totalBudget = updatedThemes.reduce((sum, theme) => sum + theme.budgetDays, 0);
    const totalUsed = updatedThemes.reduce((sum, theme) => sum + theme.usedDays, 0);
    const totalRemaining = totalBudget - totalUsed;
    
    const criticalThemes = updatedThemes.filter(theme => getCriticalityLevel(theme) === 'critical');
    const warningThemes = updatedThemes.filter(theme => getCriticalityLevel(theme) === 'warning');
    
    const themeUsage = updatedThemes.reduce((acc, theme) => {
      acc[theme.name] = {
        budget: theme.budgetDays,
        used: theme.usedDays,
        remaining: getRemainingDays(theme),
        percentage: (theme.usedDays / theme.budgetDays) * 100
      };
      return acc;
    }, {});
    return {
      totalBudget,
      totalUsed,
      totalRemaining,
      criticalThemes: criticalThemes.length,
      warningThemes: warningThemes.length,
      themeUsage
    };
  }, [updatedThemes]);
  const uniqueEmployees = [...new Set([
    ...trips.map(trip => trip.employee),
    ...updatedThemes.map(theme => theme.responsible),
    ...dailyUsage.map(usage => usage.employee)
  ].filter(Boolean))];
  const uniqueThemes = updatedThemes.map(theme => theme.name);
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Sistema Gestionale Aziendale
          </h1>
          <p className="text-gray-600">
            Gestione completa di trasferte e giornate cappate per progetti
          </p>
        </div>
        {/* Tab Navigation */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('trasferte')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'trasferte'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Gestione Trasferte
                </div>
              </button>
              <button
                onClick={() => setActiveTab('giornate-cappate')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'giornate-cappate'
                    ? 'border-purple-500 text-purple-600'
                    : 'border-transparent text-gray-500 hover:text-