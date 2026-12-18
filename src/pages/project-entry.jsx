import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '../motion/ambient.css';
import ProjectDetailPage from './ProjectDetailPage.jsx';
import './project-detail.css';

const root = document.getElementById('root');
const slug = root?.dataset.projectSlug || 'futurelearn';
const element = <ProjectDetailPage slug={slug} />;

if (root.hasChildNodes()) hydrateRoot(root, element);
else createRoot(root).render(element);
