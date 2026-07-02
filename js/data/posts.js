/**
 * posts.js — Data source (single source of truth for "Latest Updates").
 *
 * Pure data only: no DOM, no rendering. Keeping data isolated means the
 * rendering and feed logic depend on a shape, not on a hard-coded list —
 * this list could later be swapped for a `fetch()` without touching the UI.
 *
 * Note: titles use plain characters (`&`, not `&amp;`). Escaping is the
 * renderer's job (it uses textContent), so the data stays human-readable.
 *
 * @typedef {Object} Post
 * @property {string}      catLabel  Category label (uppercase display text).
 * @property {string}      catCls    CSS modifier class for the category colour.
 * @property {string}      author    Author name.
 * @property {string}      date      Display date.
 * @property {'ongoing'|'deadline'} status  Drives which status badge shows.
 * @property {string|null} deadline  Deadline text (only when status==='deadline').
 * @property {string}      emoji     Thumbnail emoji.
 * @property {string}      bg        Thumbnail background colour.
 * @property {string}      title     Post headline.
 */
(function (App) {
  'use strict';

  /** @type {Post[]} */
  App.POSTS = [
    { catLabel: 'COURSES AND WORKSHOPS', catCls: 'cat-course', author: 'ADITYA ARYAN', date: '27 JUNE 2026', status: 'ongoing', deadline: null, emoji: '🌞', bg: '#fff8e1', title: '18 Online Certificate Courses by Lawctopus Law School Starting in July: Register by June 30 & Upskill This Summer!' },
    { catLabel: 'JOBS', catCls: 'cat-job', author: 'GURJIT', date: '27 JUNE 2026', status: 'deadline', deadline: '3 Jul', emoji: '⚖️', bg: '#f0fdf4', title: 'JOB POST: Assistant Legal Adviser at Directorate of Enforcement, GOI [12 Vacancies]: Apply by July 3!' },
    { catLabel: 'LAW ADMISSIONS 2026', catCls: 'cat-admit', author: 'ADITYA ARYAN', date: '27 JUNE 2026', status: 'ongoing', deadline: null, emoji: '🏛️', bg: '#f5f3ff', title: 'Why Bengaluru Is Emerging as a Legal Education Hub — And How Ramaiah College of Law Is Shaping That Story' },
    { catLabel: 'CONFERENCES AND SEMINARS', catCls: 'cat-seminar', author: 'ADITYA ARYAN', date: '27 JUNE 2026', status: 'ongoing', deadline: null, emoji: '🎓', bg: '#eff6ff', title: "Lawctopus' Free Webinar on 'Decoding IPOs & Exploring Law Firm Domains' [June 27-28]: Register by June 27!" },
    { catLabel: 'COURSES AND WORKSHOPS', catCls: 'cat-course', author: 'ADITYA ARYAN', date: '27 JUNE 2026', status: 'ongoing', deadline: null, emoji: '📋', bg: '#fff7ed', title: "Lawctopus' Online Summer Training Program [July 1–31; Top Performer Gets Internship at LLS]: Register by June 30!" },
    { catLabel: 'CALL FOR PAPERS', catCls: 'cat-cfp', author: 'GURJIT', date: '27 JUNE 2026', status: 'deadline', deadline: '30 Sep', emoji: '📄', bg: '#fff1f2', title: 'Call for Papers: Trends in Intellectual Property Research [Volume 4 Issue 3; ISSN: 3007-8539 (Online)]: Submit by Sept 30' },
    { catLabel: 'INTERNSHIPS AND SMALL PROJECTS', catCls: 'cat-intern', author: 'SARTHAK GUPTA', date: '27 JUNE 2026', status: 'ongoing', deadline: null, emoji: '🏙️', bg: '#f0fdf4', title: 'Legal Internship at Manthan Law Firm, New Delhi [July & Aug 2026]: Apply Now!' },
    { catLabel: 'JOBS', catCls: 'cat-job', author: 'SARTHAK GUPTA', date: '27 JUNE 2026', status: 'ongoing', deadline: null, emoji: '📚', bg: '#f0fdf4', title: 'JOB POST: Legal Associates at Santosh Thakrar & Associates, Ahmedabad [Property & Banking Law]: Apply Now!' },
    { catLabel: 'INTERNSHIPS AND SMALL PROJECTS', catCls: 'cat-intern', author: 'SARTHAK GUPTA', date: '27 JUNE 2026', status: 'deadline', deadline: '7 Jul', emoji: '💼', bg: '#fefce8', title: 'Virtual Internship at Adv. Akshay Bhambri [Remote; August 2026; 08 Positions]: Apply by July 07, 2026!' },
    { catLabel: 'JOBS', catCls: 'cat-job', author: 'PRARTHNA', date: '27 JUNE 2026', status: 'ongoing', deadline: null, emoji: '🏢', bg: '#f0fdf4', title: 'JOB POST: Junior Associate at The Office of Rachana Harpale, Mumbai [Litigation; Offline]: Apply Now!' },
    { catLabel: 'INTERNSHIPS AND SMALL PROJECTS', catCls: 'cat-intern', author: 'PRARTHNA', date: '27 JUNE 2026', status: 'ongoing', deadline: null, emoji: '🏛️', bg: '#fefce8', title: 'Internship Opportunity at Office of HMJ Jasmeet Singh, Delhi [Offline]: Apply Now!' },
    { catLabel: 'JOBS', catCls: 'cat-job', author: 'PRARTHNA', date: '27 JUNE 2026', status: 'ongoing', deadline: null, emoji: '💻', bg: '#f0fdf4', title: 'JOB POST: Compliance Analyst / Compliance Executive at QuadLawTech, Gurugram [0-2 PQE; Offline]: Apply Now!' }
  ];
})(window.App = window.App || {});
