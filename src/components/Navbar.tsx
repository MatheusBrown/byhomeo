import { ArrowRight, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ABOUT_LINKS,
  EraLabel,
  SITE_CONFIG,
  SUBJECTS,
  SubjectId,
  SyllabusTopicRow,
} from '../data/subjectsData';

import { GymMode } from './GymQuizSession';

export type NavTab = 'home' | SubjectId | 'gym' | 'about';

interface SearchEntry {
  subjectId: SubjectId;
  subjectName: string;
  topic: SyllabusTopicRow;
  searchableText: string;
}

interface MegaMenuLink {
  label: string;
  onClick?: () => void;
  href?: string;
}

interface MegaMenuConfig {
  primaryHeading: string;
  primaryLinks: MegaMenuLink[];
  secondaryHeading: string;
  secondaryLinks: MegaMenuLink[];
  tertiaryHeading: string;
  tertiaryLinks: MegaMenuLink[];
}

interface NavbarProps {
  activeTab: NavTab;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onSelectTab: (tab: NavTab) => void;
  onSelectSubjectEra: (subjectId: SubjectId, era: 'ALL' | EraLabel) => void;
  onSelectTopic: (subjectId: SubjectId, topic: SyllabusTopicRow) => void;
  onStartSimulator: (subjectId: SubjectId, topicId: string, mode: 'mc' | 'oral') => void;
  onOpenGym: (subjectId?: SubjectId, mode?: GymMode) => void;
  onScrollHomeSection: (sectionId: string) => void;
}

const NAV_ITEMS: { id: NavTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'fisiologia', label: 'Fisiología' },
  { id: 'bioquimica', label: 'Bioquímica' },
  { id: 'inmunologia', label: 'Inmunología' },
  { id: 'gym', label: 'Gym' },
  { id: 'about', label: 'About' },
];

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function getTopicsForSubject(subjectId: SubjectId): SyllabusTopicRow[] {
  return SUBJECTS[subjectId].rows.filter(
    (row): row is SyllabusTopicRow => row.kind === 'topic'
  );
}

export function Navbar({
  activeTab,
  isDarkMode,
  onToggleDarkMode,
  onSelectTab,
  onSelectSubjectEra,
  onSelectTopic,
  onStartSimulator,
  onOpenGym,
  onScrollHomeSection,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<NavTab | null>(null);
  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const closeMenuTimeoutRef = useRef<number | null>(null);

  const cancelScheduledClose = () => {
    if (closeMenuTimeoutRef.current !== null) {
      window.clearTimeout(closeMenuTimeoutRef.current);
      closeMenuTimeoutRef.current = null;
    }
  };

  const openMegaMenu = (tab: NavTab) => {
    cancelScheduledClose();
    if (searchOpen) return;
    setHoveredMenu(tab);
  };

  const scheduleMegaMenuClose = () => {
    cancelScheduledClose();
    closeMenuTimeoutRef.current = window.setTimeout(() => {
      setHoveredMenu(null);
    }, 140);
  };

  const closeAllOverlays = () => {
    cancelScheduledClose();
    setHoveredMenu(null);
    setSearchOpen(false);
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    return () => cancelScheduledClose();
  }, []);

  const allEntries = useMemo<SearchEntry[]>(() => {
    const entries: SearchEntry[] = [];
    (Object.keys(SUBJECTS) as SubjectId[]).forEach((subjectId) => {
      const subject = SUBJECTS[subjectId];
      subject.rows.forEach((row) => {
        if (row.kind !== 'topic') return;
        const searchableText = normalizeText(
          [
            row.title,
            subject.name,
            row.era,
            row.tag,
            row.reference,
            row.introduction,
            ...row.objectives,
            ...row.multipleChoice.map((q) => `${q.question} ${q.explanation}`),
          ].join(' ')
        );
        entries.push({
          subjectId,
          subjectName: subject.name,
          topic: row,
          searchableText,
        });
      });
    });
    return entries;
  }, []);

  const searchResults = useMemo(() => {
    const normalized = normalizeText(query.trim());
    if (!normalized) return [];
    const tokens = normalized.split(/\s+/).filter(Boolean);

    return allEntries
      .filter((entry) =>
        tokens.every((token) => entry.searchableText.includes(token))
      )
      .sort((a, b) => {
        const aTitle = normalizeText(a.topic.title).includes(normalized) ? 1 : 0;
        const bTitle = normalizeText(b.topic.title).includes(normalized) ? 1 : 0;
        return bTitle - aTitle;
      })
      .slice(0, 8);
  }, [allEntries, query]);

  const quickSuggestions = useMemo(() => {
    const featuredIds = [
      'inmuno-complemento',
      'inmuno-cmh',
      'fisio-ciclo-cardiaco',
      'fisio-ecg',
      'bioq-proteina-gs-gi-gq',
      'bioq-04-glucolise',
    ];
    return featuredIds
      .map((id) => allEntries.find((entry) => entry.topic.id === id))
      .filter((entry): entry is SearchEntry => Boolean(entry));
  }, [allEntries]);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMobileMenuOpen(false);
        setHoveredMenu(null);
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        if (searchOpen) setSearchOpen(false);
        if (hoveredMenu) setHoveredMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, hoveredMenu]);

  const handleSelectNav = (tab: NavTab) => {
    onSelectTab(tab);
    closeAllOverlays();
  };

  const handleOpenSearch = () => {
    cancelScheduledClose();
    setMobileMenuOpen(false);
    setHoveredMenu(null);
    setSearchOpen((prev) => !prev);
  };

  const handleChooseResult = (entry: SearchEntry) => {
    onSelectTopic(entry.subjectId, entry.topic);
    closeAllOverlays();
    setQuery('');
  };

  const megaMenus = useMemo<Record<NavTab, MegaMenuConfig>>(() => {
    const fisioTopics = getTopicsForSubject('fisiologia');
    const bioqTopics = getTopicsForSubject('bioquimica');
    const inmunoTopics = getTopicsForSubject('inmunologia');

    const pickTopics = (
      topics: SyllabusTopicRow[],
      preferredIds: string[],
      fallbackCount = 6
    ) => {
      const picked = preferredIds
        .map((id) => topics.find((t) => t.id === id))
        .filter((t): t is SyllabusTopicRow => Boolean(t));
      if (picked.length >= fallbackCount) return picked.slice(0, fallbackCount);
      const remaining = topics.filter(
        (t) => !picked.some((p) => p.id === t.id)
      );
      return [...picked, ...remaining].slice(0, fallbackCount);
    };

    const fisioHighlights = pickTopics(
      fisioTopics,
      [
        'fisio-membrana',
        'fisio-ciclo-cardiaco',
        'fisio-ecg',
        'fisio-funcion-glomerular',
        'fisio-equilibrio-acido-base',
        'fisio-endocrino',
      ],
      6
    );

    const inmunoHighlights = pickTopics(
      inmunoTopics,
      [
        'inmuno-complemento',
        'inmuno-cmh',
        'inmuno-inmunoglobulinas',
        'inmuno-linfocitos-t',
        'inmuno-hipersensibilidad',
        'inmuno-inmunodeficiencias',
      ],
      6
    );

    const bioqHighlights = pickTopics(
      bioqTopics,
      [
        'bioq-01-enzimas',
        'bioq-proteina-gs-gi-gq',
        'bioq-01-metabolismo-hemo',
        'bioq-04-glucolise',
        'bioq-10-beta-oxidacion',
        'bioq-03-ciclo-da-urea',
      ],
      6
    );

    const fisioStarter = fisioHighlights[0] ?? fisioTopics[0];
    const bioqMcStarter = bioqTopics.find((t) => t.multipleChoice.length > 0);
    const bioqOralStarter = bioqTopics.find((t) => t.oralQuestions.length > 0);
    const inmunoStarter = inmunoHighlights[0] ?? inmunoTopics[0];

    return {
      home: {
        primaryHeading: `Explorar ${SITE_CONFIG.brandName}`,
        primaryLinks: [
          {
            label: 'Inicio',
            onClick: () => handleSelectNav('home'),
          },
          {
            label: 'Fisiología',
            onClick: () => handleSelectNav('fisiologia'),
          },
          {
            label: 'Bioquímica',
            onClick: () => handleSelectNav('bioquimica'),
          },
          {
            label: 'Inmunología',
            onClick: () => handleSelectNav('inmunologia'),
          },
          {
            label: 'Gym de Estudio',
            onClick: () => handleSelectNav('gym'),
          },
          {
            label: 'Actualidad en Salud 2026',
            onClick: () => {
              closeAllOverlays();
              onScrollHomeSection('noticias-salud');
            },
          },
        ],
        secondaryHeading: 'Accesos Rápidos',
        secondaryLinks: [
          {
            label: 'Vitrine 3D de Materias',
            onClick: () => {
              closeAllOverlays();
              onScrollHomeSection('vitrine-materias');
            },
          },
          {
            label: 'Noticias Ministerio de Salud',
            onClick: () => {
              closeAllOverlays();
              onScrollHomeSection('noticias-salud');
            },
          },
          {
            label: `Últimos posts ${SITE_CONFIG.instagramHandle}`,
            onClick: () => {
              closeAllOverlays();
              onScrollHomeSection('instagram-homeo');
            },
          },
          {
            label: 'Buscar temas y conceptos',
            onClick: () => {
              setHoveredMenu(null);
              setSearchOpen(true);
            },
          },
        ],
        tertiaryHeading: 'Comunidad y Material',
        tertiaryLinks: [
          {
            label: 'Apostillas impresas (WhatsApp)',
            href: SITE_CONFIG.whatsappUrl,
          },
          {
            label: `Instagram ${SITE_CONFIG.instagramHandle}`,
            href: SITE_CONFIG.instagramUrl,
          },
          {
            label: 'Portal Min. Salud Argentina',
            href: 'https://www.argentina.gob.ar/salud',
          },
        ],
      },
      fisiologia: {
        primaryHeading: 'Explorar Fisiología',
        primaryLinks: [
          {
            label: 'Ver cronograma completo',
            onClick: () => {
              closeAllOverlays();
              onSelectSubjectEra('fisiologia', 'ALL');
            },
          },
          {
            label: '1° ERA · Excitabilidad y Cardio',
            onClick: () => {
              closeAllOverlays();
              onSelectSubjectEra('fisiologia', 'ERA 1');
            },
          },
          {
            label: '2° ERA · Respiratorio, Renal y Digestivo',
            onClick: () => {
              closeAllOverlays();
              onSelectSubjectEra('fisiologia', 'ERA 2');
            },
          },
          {
            label: '3° ERA · Neurofisiología y Endocrino',
            onClick: () => {
              closeAllOverlays();
              onSelectSubjectEra('fisiologia', 'ERA 3');
            },
          },
        ],
        secondaryHeading: 'Temas Frecuentes',
        secondaryLinks: fisioHighlights.map((topic) => ({
          label: topic.title,
          onClick: () => {
            closeAllOverlays();
            onSelectTopic('fisiologia', topic);
          },
        })),
        tertiaryHeading: 'Práctica y Recursos',
        tertiaryLinks: [
          ...(fisioStarter
            ? [
                {
                  label: 'Simulador Multiple Choice',
                  onClick: () => {
                    closeAllOverlays();
                    onStartSimulator('fisiologia', fisioStarter.id, 'mc');
                  },
                },
                {
                  label: 'Práctica de Examen Oral',
                  onClick: () => {
                    closeAllOverlays();
                    onStartSimulator('fisiologia', fisioStarter.id, 'oral');
                  },
                },
              ]
            : []),
          {
            label: 'Pedir apostilla de Fisiología',
            href: SITE_CONFIG.whatsappUrl,
          },
          {
            label: `Ver esquemas en ${SITE_CONFIG.instagramHandle}`,
            href: SITE_CONFIG.instagramUrl,
          },
        ],
      },
      bioquimica: {
        primaryHeading: 'Explorar Bioquímica',
        primaryLinks: [
          {
            label: 'Ver cronograma completo',
            onClick: () => {
              closeAllOverlays();
              onSelectSubjectEra('bioquimica', 'ALL');
            },
          },
          {
            label: '1° ERA · Enzimas, Señalización y Bioenergética',
            onClick: () => {
              closeAllOverlays();
              onSelectSubjectEra('bioquimica', 'ERA 1');
            },
          },
          {
            label: '2° ERA · Hemo, Carbohidratos, Lípidos y A.A',
            onClick: () => {
              closeAllOverlays();
              onSelectSubjectEra('bioquimica', 'ERA 2');
            },
          },
        ],
        secondaryHeading: 'Temas Frecuentes',
        secondaryLinks: bioqHighlights.map((topic) => ({
          label: topic.title,
          onClick: () => {
            closeAllOverlays();
            onSelectTopic('bioquimica', topic);
          },
        })),
        tertiaryHeading: 'Práctica y Recursos',
        tertiaryLinks: [
          ...(bioqMcStarter
            ? [
                {
                  label: 'Simulador Multiple Choice',
                  onClick: () => {
                    closeAllOverlays();
                    onStartSimulator('bioquimica', bioqMcStarter.id, 'mc');
                  },
                },
              ]
            : []),
          ...(bioqOralStarter
            ? [
                {
                  label: 'Práctica de Examen Oral',
                  onClick: () => {
                    closeAllOverlays();
                    onStartSimulator('bioquimica', bioqOralStarter.id, 'oral');
                  },
                },
              ]
            : []),
          {
            label: 'Buscar temas de Bioquímica',
            onClick: () => {
              setHoveredMenu(null);
              setSearchOpen(true);
            },
          },
          {
            label: 'Pedir apostilla de Bioquímica',
            href: SITE_CONFIG.whatsappUrl,
          },
          {
            label: `Ver rutas en ${SITE_CONFIG.instagramHandle}`,
            href: SITE_CONFIG.instagramUrl,
          },
        ],
      },
      inmunologia: {
        primaryHeading: 'Explorar Inmunología',
        primaryLinks: [
          {
            label: 'Ver cronograma completo',
            onClick: () => {
              closeAllOverlays();
              onSelectSubjectEra('inmunologia', 'ALL');
            },
          },
          {
            label: 'Unidad 01 · Inmunidad Innata',
            onClick: () => {
              closeAllOverlays();
              onSelectSubjectEra('inmunologia', 'ERA 1');
            },
          },
          {
            label: 'Unidad 02 · Inmunidad Adaptativa',
            onClick: () => {
              closeAllOverlays();
              onSelectSubjectEra('inmunologia', 'ERA 2');
            },
          },
          {
            label: 'Unidad 03 · Inmunología Clínica',
            onClick: () => {
              closeAllOverlays();
              onSelectSubjectEra('inmunologia', 'ERA 3');
            },
          },
        ],
        secondaryHeading: 'Temas Esenciales',
        secondaryLinks: inmunoHighlights.map((topic) => ({
          label: topic.title,
          onClick: () => {
            closeAllOverlays();
            onSelectTopic('inmunologia', topic);
          },
        })),
        tertiaryHeading: 'Práctica y Recursos',
        tertiaryLinks: [
          ...(inmunoStarter
            ? [
                {
                  label: 'Simulador Multiple Choice',
                  onClick: () => {
                    closeAllOverlays();
                    onStartSimulator('inmunologia', inmunoStarter.id, 'mc');
                  },
                },
                {
                  label: 'Práctica de Examen Oral',
                  onClick: () => {
                    closeAllOverlays();
                    onStartSimulator('inmunologia', inmunoStarter.id, 'oral');
                  },
                },
              ]
            : []),
          {
            label: 'Pedir apostilla de Inmunología',
            href: SITE_CONFIG.whatsappUrl,
          },
          {
            label: `Ver esquemas en ${SITE_CONFIG.instagramHandle}`,
            href: SITE_CONFIG.instagramUrl,
          },
        ],
      },
      gym: {
        primaryHeading: 'Gym de Estudio',
        primaryLinks: [
          {
            label: 'Configurar entrenamiento',
            onClick: () => {
              closeAllOverlays();
              onOpenGym();
            },
          },
          {
            label: 'Entrenar Fisiología',
            onClick: () => {
              closeAllOverlays();
              onOpenGym('fisiologia', 'mixed');
            },
          },
          {
            label: 'Entrenar Inmunología',
            onClick: () => {
              closeAllOverlays();
              onOpenGym('inmunologia', 'mixed');
            },
          },
          {
            label: 'Entrenar Bioquímica',
            onClick: () => {
              closeAllOverlays();
              onOpenGym('bioquimica', 'mixed');
            },
          },
        ],
        secondaryHeading: 'Modalidades',
        secondaryLinks: [
          {
            label: 'Solo Multiple Choice',
            onClick: () => {
              closeAllOverlays();
              onOpenGym('fisiologia', 'mc');
            },
          },
          {
            label: 'Solo Respuesta escrita',
            onClick: () => {
              closeAllOverlays();
              onOpenGym('fisiologia', 'written');
            },
          },
          {
            label: 'Entrenamiento Mixto',
            onClick: () => {
              closeAllOverlays();
              onOpenGym('fisiologia', 'mixed');
            },
          },
        ],
        tertiaryHeading: 'Material y Comunidad',
        tertiaryLinks: [
          {
            label: 'Buscar temas y conceptos',
            onClick: () => {
              setHoveredMenu(null);
              setSearchOpen(true);
            },
          },
          {
            label: 'Apostillas impresas (WhatsApp)',
            href: SITE_CONFIG.whatsappUrl,
          },
          {
            label: `Instagram ${SITE_CONFIG.instagramHandle}`,
            href: SITE_CONFIG.instagramUrl,
          },
        ],
      },
      about: {
        primaryHeading: `Sobre ${SITE_CONFIG.brandName}`,
        primaryLinks: [
          {
            label: 'Centro de comunidad y ayuda',
            onClick: () => handleSelectNav('about'),
          },
          ...ABOUT_LINKS.map((item) => ({
            label: item.title,
            href: item.url,
          })),
        ],
        secondaryHeading: 'Materias y Práctica',
        secondaryLinks: [
          {
            label: 'Fisiología',
            onClick: () => handleSelectNav('fisiologia'),
          },
          {
            label: 'Bioquímica',
            onClick: () => handleSelectNav('bioquimica'),
          },
          {
            label: 'Inmunología',
            onClick: () => handleSelectNav('inmunologia'),
          },
          {
            label: 'Gym de Estudio',
            onClick: () => handleSelectNav('gym'),
          },
        ],
        tertiaryHeading: 'Accesos Directos',
        tertiaryLinks: [
          {
            label: 'Buscar temas y conceptos',
            onClick: () => {
              setHoveredMenu(null);
              setSearchOpen(true);
            },
          },
          {
            label: 'Actualidad en Salud 2026',
            onClick: () => {
              closeAllOverlays();
              onScrollHomeSection('noticias-salud');
            },
          },
        ],
      },
    };
  }, [
    onOpenGym,
    onScrollHomeSection,
    onSelectSubjectEra,
    onSelectTopic,
    onStartSimulator,
  ]);

  const activeMegaMenu = hoveredMenu && !searchOpen ? megaMenus[hoveredMenu] : null;
  const isDropdownVisible = Boolean(activeMegaMenu || searchOpen);

  return (
    <>
      <header
        onMouseLeave={scheduleMegaMenuClose}
        onMouseEnter={cancelScheduledClose}
        className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
          isDropdownVisible
            ? 'bg-white dark:bg-[#141416]'
            : 'bg-[#FBFBFD]/85 dark:bg-[#141416]/85 backdrop-blur-xl border-b border-black/[0.06] dark:border-white/[0.08]'
        }`}
      >
        <div className="max-w-[1024px] mx-auto px-5 sm:px-6 h-12 md:h-11 flex items-center justify-between md:justify-center md:gap-10">
          {/* Logo isotipo h. */}
          <button
            type="button"
            onClick={() => handleSelectNav('home')}
            onMouseEnter={scheduleMegaMenuClose}
            aria-label={SITE_CONFIG.brandName}
            className="inline-flex items-center hover:opacity-75 transition-opacity shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]/25 dark:focus-visible:ring-white/30 rounded-sm p-1 -ml-1 md:ml-0"
          >
            <svg
              viewBox="0 0 326 314"
              className="h-[19px] md:h-[18px] w-auto"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M0 12L60 0V124C71 104 99 91 133 91C180 91 210 124 210 186V310H155V186C155 150 137 131 111 131C82 131 60 148 60 176V310H5L0 12Z"
                className="fill-[#0E4D3A] dark:fill-[#2EB68B] transition-colors"
              />
              <circle cx="291" cy="279" r="33" fill="#D5A65E" />
            </svg>
          </button>

          {/* Apple-style centered single-line links with hover mega-menu triggers */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-9 h-full"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              const isHovered = hoveredMenu === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectNav(item.id)}
                  onMouseEnter={() => openMegaMenu(item.id)}
                  onFocus={() => openMegaMenu(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  aria-expanded={isHovered}
                  className={`h-full inline-flex items-center text-[12px] tracking-[-0.01em] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]/25 dark:focus-visible:ring-white/30 rounded-sm px-0.5 ${
                    isHovered || isActive
                      ? 'text-[#1D1D1F] dark:text-[#F5F5F7] font-medium'
                      : 'text-[#1D1D1F]/72 dark:text-[#F5F5F7]/72 hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] font-normal'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right action icons: Search + Night Mode + Mobile Menu */}
          <div
            onMouseEnter={scheduleMegaMenuClose}
            className="flex items-center gap-1 md:gap-1.5 shrink-0"
          >
            <button
              type="button"
              onClick={handleOpenSearch}
              aria-label="Buscar temas y palabras clave"
              aria-expanded={searchOpen}
              title="Buscar (⌘K)"
              className={`inline-flex items-center justify-center w-9 h-9 md:w-8 md:h-8 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]/25 dark:focus-visible:ring-white/30 ${
                searchOpen
                  ? 'text-[#1D1D1F] dark:text-[#F5F5F7] bg-black/[0.06] dark:bg-white/[0.12]'
                  : 'text-[#1D1D1F]/80 dark:text-[#F5F5F7]/80 hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] hover:bg-black/[0.04] dark:hover:bg-white/[0.08]'
              }`}
            >
              {searchOpen ? (
                <X className="w-[15px] h-[15px]" strokeWidth={1.7} />
              ) : (
                <Search className="w-[15px] h-[15px]" strokeWidth={1.7} />
              )}
            </button>

            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={isDarkMode ? 'Activar modo claro' : 'Activar modo noturno'}
              aria-pressed={isDarkMode}
              title={isDarkMode ? 'Modo claro' : 'Modo noturno'}
              className="inline-flex items-center justify-center w-9 h-9 md:w-8 md:h-8 rounded-full text-[#1D1D1F]/80 dark:text-[#F5F5F7]/85 hover:text-[#1D1D1F] dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.08] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]/25 dark:focus-visible:ring-white/30"
            >
              {isDarkMode ? (
                <Sun className="w-[15px] h-[15px]" strokeWidth={1.75} />
              ) : (
                <Moon className="w-[15px] h-[15px]" strokeWidth={1.75} />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setHoveredMenu(null);
                setMobileMenuOpen((prev) => !prev);
              }}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-[#1D1D1F]/85 dark:text-[#F5F5F7]/85 hover:bg-black/[0.04] dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-[18px] h-[18px]" strokeWidth={1.7} />
              ) : (
                <Menu className="w-[18px] h-[18px]" strokeWidth={1.7} />
              )}
            </button>
          </div>
        </div>

        {/* Apple-style Hover Mega-Menu Curtain (Desktop) */}
        {activeMegaMenu && hoveredMenu && (
          <div
            key={hoveredMenu}
            className="hidden md:block w-full bg-white dark:bg-[#141416] border-b border-black/[0.06] dark:border-white/[0.08] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.12)] dark:shadow-[0_28px_56px_-20px_rgba(0,0,0,0.65)] animate-subtle-fade"
          >
            <div className="max-w-[980px] mx-auto px-6 pt-9 pb-14">
              <div className="grid grid-cols-12 gap-x-10 gap-y-6">
                {/* Column 1: Primary Large Bold Links (Apple "Shop" column) */}
                <div className="col-span-5 pr-4">
                  <p className="text-[12px] font-normal text-[#6E6E73] dark:text-[#8E8E93] mb-3.5 tracking-[0.005em]">
                    {activeMegaMenu.primaryHeading}
                  </p>
                  <ul className="space-y-1.5">
                    {activeMegaMenu.primaryLinks.map((link) => (
                      <li key={link.label}>
                        {link.href ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={closeAllOverlays}
                            className="inline-block text-[22px] lg:text-[24px] font-semibold tracking-[-0.025em] leading-[1.32] text-[#1D1D1F] dark:text-[#F5F5F7] hover:text-[#0E4D3A] dark:hover:text-[#34D399] transition-colors duration-150"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={link.onClick}
                            className="text-left text-[22px] lg:text-[24px] font-semibold tracking-[-0.025em] leading-[1.32] text-[#1D1D1F] dark:text-[#F5F5F7] hover:text-[#0E4D3A] dark:hover:text-[#34D399] transition-colors duration-150 cursor-pointer"
                          >
                            {link.label}
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 2: Quick Links (Apple "Quick Links" column) */}
                <div className="col-span-3">
                  <p className="text-[12px] font-normal text-[#6E6E73] dark:text-[#8E8E93] mb-3.5 tracking-[0.005em]">
                    {activeMegaMenu.secondaryHeading}
                  </p>
                  <ul className="space-y-2">
                    {activeMegaMenu.secondaryLinks.map((link) => (
                      <li key={link.label}>
                        {link.href ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={closeAllOverlays}
                            className="inline-block text-[13px] font-semibold text-[#1D1D1F]/88 dark:text-[#F5F5F7]/85 hover:text-[#0E4D3A] dark:hover:text-[#34D399] transition-colors leading-[1.5]"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={link.onClick}
                            className="text-left text-[13px] font-semibold text-[#1D1D1F]/88 dark:text-[#F5F5F7]/85 hover:text-[#0E4D3A] dark:hover:text-[#34D399] transition-colors leading-[1.5] cursor-pointer"
                          >
                            {link.label}
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 3: Special / Practice & Resources (Apple 3rd column) */}
                <div className="col-span-4">
                  <p className="text-[12px] font-normal text-[#6E6E73] dark:text-[#8E8E93] mb-3.5 tracking-[0.005em]">
                    {activeMegaMenu.tertiaryHeading}
                  </p>
                  <ul className="space-y-2">
                    {activeMegaMenu.tertiaryLinks.map((link) => (
                      <li key={link.label}>
                        {link.href ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={closeAllOverlays}
                            className="inline-block text-[13px] font-semibold text-[#1D1D1F]/88 dark:text-[#F5F5F7]/85 hover:text-[#0E4D3A] dark:hover:text-[#34D399] transition-colors leading-[1.5]"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={link.onClick}
                            className="text-left text-[13px] font-semibold text-[#1D1D1F]/88 dark:text-[#F5F5F7]/85 hover:text-[#0E4D3A] dark:hover:text-[#34D399] transition-colors leading-[1.5] cursor-pointer"
                          >
                            {link.label}
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Apple-style Global Search Flyout */}
        {searchOpen && (
          <div className="border-t border-black/[0.06] dark:border-white/[0.08] bg-white/98 dark:bg-[#141416]/98 backdrop-blur-2xl animate-subtle-fade">
            <div className="max-w-[720px] mx-auto px-5 sm:px-6 py-7 sm:py-9">
              <div className="flex items-center gap-3 pb-4 border-b border-[#F0F0F0] dark:border-[#26262B]">
                <Search
                  className="w-5 h-5 text-[#86868B] shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Buscar en ${SITE_CONFIG.brandName} (temas, palabras clave, capítulos...)`}
                  aria-label="Buscar temas o palabras clave"
                  className="w-full bg-transparent text-[19px] sm:text-[22px] font-medium tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#86868B] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      searchInputRef.current?.focus();
                    }}
                    aria-label="Limpiar búsqueda"
                    className="w-7 h-7 rounded-full bg-[#F5F5F7] dark:bg-[#26262B] text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="mt-6 max-h-[55vh] overflow-y-auto">
                {!query.trim() ? (
                  <div>
                    <p className="text-[12px] font-medium text-[#86868B] mb-3">
                      Accesos rápidos
                    </p>
                    <ul className="space-y-1">
                      {quickSuggestions.map((entry) => (
                        <li key={entry.topic.id}>
                          <button
                            type="button"
                            onClick={() => handleChooseResult(entry)}
                            className="group w-full flex items-center justify-between gap-3 px-3 py-2.5 -mx-3 rounded-xl hover:bg-[#F5F5F7] dark:hover:bg-white/[0.06] transition-colors text-left cursor-pointer"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <ArrowRight className="w-3.5 h-3.5 text-[#86868B] group-hover:text-[#1D1D1F] dark:group-hover:text-[#F5F5F7] group-hover:translate-x-0.5 transition-all shrink-0" />
                              <span className="text-[14px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                                {entry.topic.title}
                              </span>
                            </div>
                            <span className="text-[12px] text-[#86868B] whitespace-nowrap shrink-0">
                              {entry.subjectName} · {entry.topic.era}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : searchResults.length === 0 ? (
                  <div className="py-8 text-center">
                    <p className="text-[15px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                      Sin resultados para “{query}”
                    </p>
                    <p className="text-[13px] text-[#86868B] mt-1">
                      Probá buscando por tema, concepto clave (ej. AMPc, CMH, ECG, complemento) o capítulo.
                    </p>
                  </div>
                ) : (
                  <div>
                    <p className="text-[12px] font-medium text-[#86868B] mb-3 tabular-nums">
                      Resultados ({searchResults.length})
                    </p>
                    <ul className="space-y-1">
                      {searchResults.map((entry) => (
                        <li key={`${entry.subjectId}-${entry.topic.id}`}>
                          <button
                            type="button"
                            onClick={() => handleChooseResult(entry)}
                            className="group w-full flex items-start justify-between gap-4 px-3 py-3 -mx-3 rounded-xl hover:bg-[#F5F5F7] dark:hover:bg-white/[0.06] transition-colors text-left cursor-pointer"
                          >
                            <div className="flex items-start gap-3 min-w-0">
                              <span
                                className="text-[17px] leading-none mt-0.5 shrink-0"
                                aria-hidden="true"
                              >
                                {entry.topic.emoji}
                              </span>
                              <div className="min-w-0">
                                <p className="text-[14px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                                  {entry.topic.title}
                                </p>
                                <p className="text-[12px] text-[#6E6E73] dark:text-[#A1A1A6] line-clamp-1 mt-0.5">
                                  {entry.topic.introduction}
                                </p>
                              </div>
                            </div>
                            <div className="text-right shrink-0">
                              <p className="text-[12px] font-medium text-[#515154] dark:text-[#D1D1D6] whitespace-nowrap">
                                {entry.subjectName}
                              </p>
                              <p className="font-[var(--font-mono)] text-[11px] text-[#86868B] whitespace-nowrap mt-0.5">
                                {entry.topic.era}
                              </p>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navegación móvil"
            className="md:hidden border-t border-black/[0.06] dark:border-white/[0.08] bg-white/95 dark:bg-[#141416]/95 backdrop-blur-2xl px-6 py-4 animate-subtle-fade"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectNav(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-[17px] tracking-[-0.015em] transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#1D1D1F] dark:text-[#F5F5F7] font-semibold bg-[#F5F5F7] dark:bg-white/[0.08]'
                        : 'text-[#1D1D1F]/80 dark:text-[#F5F5F7]/80 hover:bg-[#FAFAFA] dark:hover:bg-white/[0.05] hover:text-[#1D1D1F] dark:hover:text-white font-medium'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Apple-style soft frosted page blur backdrop when hover mega-menu or search is open */}
      {isDropdownVisible && (
        <div
          aria-hidden="true"
          onClick={closeAllOverlays}
          onMouseEnter={activeMegaMenu ? scheduleMegaMenuClose : undefined}
          className="fixed inset-0 z-40 bg-black/20 dark:bg-black/55 backdrop-blur-md transition-opacity duration-200"
        />
      )}
    </>
  );
}
