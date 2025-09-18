// StatEntreprise.jsx
import React, { useState, useEffect } from 'react'; 
import { motion } from 'framer-motion';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import StatEntrepriseService from '../services/StatEntrepriseService';
import styles from './StatEntreprise.module.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

function StatEntreprise() {
  // Données statiques pour d'autres cartes
  const performanceScore = "88%";

  // Récupération de l'ID de l'entreprise
  const user = JSON.parse(localStorage.getItem("user"));
  const entrepriseId = user?.id || 0;

  // États pour le donut chart des dépenses et son sélecteur (donutPeriod)
  const [donutPeriod, setDonutPeriod] = useState("month"); // "month" ou "year"
  const [donutExpenseData, setDonutExpenseData] = useState(null);
  const [totalExpense, setTotalExpense] = useState(null);

  // États pour le graphique des missions agrégées
  const [projectsPeriod, setProjectsPeriod] = useState("month"); // "day", "week", "month", "year"
  const [aggregatedData, setAggregatedData] = useState({ labels: [], datasets: [] });

  // États pour la période des vues de profil
  const [profilePeriod, setProfilePeriod] = useState("7"); // nombre de jours
  const [profileChartData, setProfileChartData] = useState({ labels: [], datasets: [] });

  // Options chart
  const projectChartOptions = {
    responsive: true,
    plugins: { legend: { display: true }, tooltip: { mode: 'index', intersect: false } },
    scales: {
      x: { title: { display: true, text: 'Périodes' } },
      y: { title: { display: true, text: 'Nombre de missions' }, beginAtZero: true }
    }
  };
  const profileOptions = {
    responsive: true,
    plugins: { legend: { display: true }, tooltip: { mode: 'index', intersect: false } },
    scales: {
      x: { title: { display: true, text: 'Date' } },
      y: { title: { display: true, text: 'Vues de profil' } }
    }
  };
  const donutExpenseOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' },
      tooltip: {
        callbacks: {
          label: (context) => {
            const value = context.raw || 0;
            return (value / 100).toFixed(2) + " €";
          }
        }
      }
    }
  };
  const cardVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  // Chargement dynamique des données du donut chart
  useEffect(() => {
    async function fetchDonut() {
      try {
        const data = await StatEntrepriseService.getDonutExpenseData(entrepriseId, donutPeriod);
        const { firstSlice = 0, finalPayment = 0, frozenFunds = 0 } = data;
        setDonutExpenseData({
          labels: ["1ʳᵉ tranche", "2ᵉ tranche", "Fonds gelés"],
          datasets: [{
            data: [firstSlice, finalPayment, frozenFunds],
            backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56"]
          }]
        });
        setTotalExpense(firstSlice + finalPayment + frozenFunds);
      } catch (err) {
        console.error("Erreur Donut :", err);
      }
    }
    if (entrepriseId) fetchDonut();
  }, [entrepriseId, donutPeriod]);

  // Missions agrégées
  useEffect(() => {
    async function fetchMissions() {
      try {
        const data = await StatEntrepriseService.getAggregatedMissions(entrepriseId, projectsPeriod);
        const borderColors = ["#0C68FF", "#F39C12", "#2ecc71", "#FF0000"];
        const bgColors = ["rgba(12,104,255,0.2)", "rgba(243,156,18,0.2)", "rgba(46,204,113,0.2)", "rgba(255,0,0,0.2)"];
        const forced = data.datasets.map((ds, i) => ({
          ...ds,
          borderColor: borderColors[i] || "#000",
          backgroundColor: bgColors[i] || "rgba(0,0,0,0.1)"
        }));
        setAggregatedData({ labels: data.labels, datasets: forced });
      } catch (err) {
        console.error("Erreur Missions :", err);
      }
    }
    if (entrepriseId) fetchMissions();
  }, [entrepriseId, projectsPeriod]);

  // Vues de profil
  useEffect(() => {
    async function fetchProfiles() {
      try {
        const data = await StatEntrepriseService.getProfileViews(entrepriseId, parseInt(profilePeriod));
        setProfileChartData({
          labels: data.labels,
          datasets: [{
            label: 'Vues de profil',
            data: data.data,
            borderColor: '#0C68FF',
            backgroundColor: 'rgba(12,104,255,0.2)'
          }]
        });
      } catch (err) {
        console.error("Erreur Profil :", err);
      }
    }
    if (entrepriseId) fetchProfiles();
  }, [entrepriseId, profilePeriod]);

  return (
    <div className={styles.statsContainer}>
      <motion.h1
        className={styles.title}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        Tableau de bord Entreprise
      </motion.h1>
      <motion.p
        className={styles.subTitle}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        Suivez vos dépenses, le statut des projets et les alertes de risques.
      </motion.p>
      <motion.p
        className={styles.note}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        Données mises à jour automatiquement depuis l’API.
      </motion.p>

      <div className={styles.mainColumns}>
        {/* Colonne de gauche */}
        <div className={styles.leftColumn}>
          <motion.div 
            className={styles.card}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>Dépenses</h2>
              <div className={styles.periodSelect}>
                <select
                  className={styles.select}
                  value={donutPeriod}
                  onChange={e => setDonutPeriod(e.target.value)}
                >
                  <option value="month">Mois précédent</option>
                  <option value="year">Année précédente</option>
                </select>
              </div>
            </div>
            <a href="#expense-history" className={styles.link}>Historique des dépenses</a>
            <div className={styles.earningsAmount}>
              {totalExpense !== null ? (totalExpense / 100).toFixed(2) + " €" : "Chargement…"}
            </div>
            <div className={styles.donutChart}>
              {donutExpenseData
                ? <Doughnut data={donutExpenseData} options={donutExpenseOptions} />
                : <p>Chargement graphique…</p>
              }
            </div>
          </motion.div>

          <motion.div 
            className={styles.profileMetrics}
            variants={cardVariants}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className={styles.profileMetricsTitle}>Vues de profil</h3>
            <div className={styles.metricsNav}>
              <select
                className={styles.select}
                value={profilePeriod}
                onChange={e => setProfilePeriod(e.target.value)}
              >
                <option value="7">7 derniers jours</option>
                <option value="14">14 derniers jours</option>
                <option value="30">30 derniers jours</option>
              </select>
            </div>
            <div className={styles.profileChart}>
              <Bar data={profileChartData} options={profileOptions} />
            </div>
            <a href="/ProfilePage" className={styles.link}>Mon profil</a>
          </motion.div>
        </div>

        {/* Colonne de droite */}
        <div className={styles.rightColumn}>
          <motion.div 
            className={`${styles.card} ${styles.proposalsCard}`}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className={styles.proposalsHeader}>
              <h2 className={styles.cardTitle}>Statut des projets</h2>
              <select 
                className={styles.select} 
                value={projectsPeriod}
                onChange={e => setProjectsPeriod(e.target.value)}
              >
                <option value="day">Ce mois (par jour)</option>
                <option value="week">Mois dernier (par semaine)</option>
                <option value="month">4 derniers mois</option>
                <option value="year">Dernière année</option>
              </select>
            </div>
            <div className={styles.proposalsChart}>
              <Bar data={aggregatedData} options={projectChartOptions} />
            </div>
            <a href="#project-details" className={styles.link}>Détails des projets</a>
          </motion.div>

        </div>
      </div>
    </div>
  );
}

export default StatEntreprise;
