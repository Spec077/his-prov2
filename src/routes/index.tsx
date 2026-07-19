import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import {
  ArrowRight,
  BarChart3,
  BedDouble,
  Boxes,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  CreditCard,
  FileText,
  FlaskConical,
  MessageSquareText,
  PackageCheck,
  Pill,
  Plug,
  ReceiptText,
  Smartphone,
  Stethoscope,
  LayoutDashboard,
  ListChecks,
  HeartPulse,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  CloudUpload,
  UserPlus,
  UserRoundPlus,
  UsersRound,
} from 'lucide-react'

const facilityTypes = [
  'Modern Hospitals',
  'Growing Clinics',
  'Medical Centres',
  'Healthcare Networks',
]

const productModules = [
  {
    icon: LayoutDashboard,
    title: 'Command dashboard',
    body: 'Track appointments, revenue, patient flow, and pending work in real time.',
  },
  {
    icon: UsersRound,
    title: 'Patient records',
    body: 'Keep demographics, visits, notes, billing, and care history connected.',
  },
  {
    icon: CalendarDays,
    title: 'Appointments',
    body: 'Coordinate clinics, diagnostics, wards, and follow-up schedules.',
  },
  {
    icon: CreditCard,
    title: 'Billing operations',
    body: 'Manage invoices, payments, claims, approvals, and revenue visibility.',
  },
  {
    icon: BarChart3,
    title: 'Facility insights',
    body: 'See the signals that help leadership make faster operational decisions.',
  },
]

const pricingPlans = [
  {
    name: 'Starter',
    note: 'For small clinics and single-location practices.',
    price: 'Free',
    cadence: '',
    cta: 'Start free',
    badge: 'Free',
    features: [
      'Up to 50 patient records',
      'Patient management',
      'Scheduling and appointments',
      'Basic reporting',
      'Email support',
    ],
  },
  {
    name: 'Professional',
    note: 'For growing facilities with fuller clinical operations.',
    price: 'N129,000',
    cadence: '/ month',
    cta: 'Start with pro',
    badge: 'Pro',
    features: [
      'Up to 15 users',
      'OPD, wards, and laboratory',
      'Inventory and pharmacy',
      'Advanced reporting',
      'Priority support',
    ],
  },
  {
    name: 'Advanced',
    note: 'For multi-location hospitals and healthcare networks.',
    price: 'Custom',
    cadence: '',
    cta: 'Talk with us',
    badge: 'Adv',
    featured: true,
    features: [
      'Unlimited users',
      'Multi-location management',
      'Custom integrations',
      'Dedicated account manager',
      'SLA and compliance support',
    ],
  },
]

const moduleCatalog = [
  {
    category: 'Clinical',
    icon: UsersRound,
    title: 'Patient management',
    body: 'Registration, records, visit history, consultations, and care notes.',
  },
  {
    category: 'Operations',
    icon: CalendarDays,
    title: 'Appointments',
    body: 'Clinic schedules, queues, reminders, and calendar coordination.',
  },
  {
    category: 'Clinical',
    icon: FileText,
    title: 'Electronic health records',
    body: 'Clinical notes, diagnoses, documents, and encounter history.',
  },
  {
    category: 'Clinical',
    icon: Stethoscope,
    title: 'Clinical and nursing',
    body: 'Vitals, rounds, treatment plans, handovers, and ward workflows.',
  },
  {
    category: 'Clinical',
    icon: FlaskConical,
    title: 'Laboratory',
    body: 'Requests, sample tracking, result entry, and approvals.',
  },
  {
    category: 'Operations',
    icon: Pill,
    title: 'Pharmacy',
    body: 'Prescriptions, dispensing, stock movement, and refill controls.',
  },
  {
    category: 'Finance',
    icon: ReceiptText,
    title: 'Billing and invoicing',
    body: 'Invoices, payments, claims, approvals, and account visibility.',
  },
  {
    category: 'Operations',
    icon: PackageCheck,
    title: 'Inventory',
    body: 'Stock levels, procurement, issue logs, and reorder alerts.',
  },
  {
    category: 'Clinical',
    icon: BedDouble,
    title: 'IPD and wards',
    body: 'Admissions, bed assignment, transfers, and discharge tracking.',
  },
  {
    category: 'Administration',
    icon: BarChart3,
    title: 'Reports and analytics',
    body: 'Operational, clinical, and financial reporting for leaders.',
  },
  {
    category: 'Administration',
    icon: MessageSquareText,
    title: 'Communication',
    body: 'Internal messages, patient notifications, and team updates.',
  },
  {
    category: 'Administration',
    icon: Plug,
    title: 'Integrations',
    body: 'Connect payment tools, labs, insurance partners, and other systems.',
  },
  {
    category: 'Clinical',
    icon: Smartphone,
    title: 'Patient portal',
    body: 'Let patients view appointments, records, and updates online.',
  },
  {
    category: 'Operations',
    icon: Boxes,
    title: 'Asset management',
    body: 'Track medical equipment, maintenance, and facility resources.',
  },
]

const moduleTabs = [
  'All Modules',
  'Clinical',
  'Operations',
  'Finance',
  'Administration',
]

const workflowSteps = [
  {
    icon: UserPlus,
    title: 'Create facility',
    body: 'Add your locations, departments, roles, and first team members.',
  },
  {
    icon: LayoutDashboard,
    title: 'Choose modules',
    body: 'Pick the clinical, operations, finance, and admin tools you need.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Shape workflows',
    body: 'Set queues, permissions, billing rules, forms, and approvals.',
  },
  {
    icon: CloudUpload,
    title: 'Launch care teams',
    body: 'Import records, onboard users, and start daily operations.',
  },
]

const faqs = [
  {
    question: 'Can HIS.pro work for both clinics and hospitals?',
    answer:
      'Yes. You can start with a lean clinic setup and add modules for wards, pharmacy, laboratory, inventory, billing, and reporting as your facility grows.',
  },
  {
    question: 'How long does onboarding usually take?',
    answer:
      'Simple facilities can get started quickly after setup. Larger hospitals usually follow a guided rollout that covers configuration, data import, user training, and go-live support.',
  },
  {
    question: 'Can we choose only the modules we need?',
    answer:
      'Yes. HIS.pro is modular, so your team can activate the tools that match your current workflows and expand later.',
  },
  {
    question: 'Do you support data migration?',
    answer:
      'Yes. We help teams move core patient, appointment, billing, and service data into a clean structure before launch.',
  },
]

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  const [facilityIndex, setFacilityIndex] = useState(0)
  const [activeModuleTab, setActiveModuleTab] = useState('Clinical')
  const visibleModules =
    activeModuleTab === 'All Modules'
      ? moduleCatalog
      : moduleCatalog.filter((module) => module.category === activeModuleTab)

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setFacilityIndex((currentIndex) => (currentIndex + 1) % facilityTypes.length)
    }, 2000)

    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <main className="hero-page">
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">
            The Operating System for{' '}
            <span key={facilityTypes[facilityIndex]} className="hero-highlight">
              {facilityTypes[facilityIndex]}
            </span>
          </h1>
          <p>
            Modular, cloud-native, and built to adapt the way you work, deliver
            care or handle your workflow.
          </p>

          <div className="hero-actions">
            <a className="hero-primary" href="">
              Get started
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="hero-secondary" href="/about">
              View platform
            </a>
          </div>

          <div className="hero-proof" aria-label="Platform assurances">
            <span>
              <Check size={14} aria-hidden="true" />
              Go live fast
            </span>
            <span>
              <ShieldCheck size={14} aria-hidden="true" />
              HIPAA ready
            </span>
            <span>
              <Clock3 size={14} aria-hidden="true" />
              24/7 operations
            </span>
          </div>
        </div>

        <div className="hero-product" aria-label="HIS.pro product preview">
          <div className="side-card appointments-card">
            <div className="mini-card-title">
              <CalendarDays size={15} aria-hidden="true" />
              Appointments
            </div>
            <div className="schedule-list">
              <span style={{ '--bar-color': '#cfe4ff' } as React.CSSProperties}>
                John Doe
              </span>
              <span style={{ '--bar-color': '#c9f4e9' } as React.CSSProperties}>
                Mary Johnson
              </span>
              <span style={{ '--bar-color': '#f6d5de' } as React.CSSProperties}>
                Ahmed Musa
              </span>
              <span style={{ '--bar-color': '#f8e5b8' } as React.CSSProperties}>
                Grace Daniel
              </span>
            </div>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-sidebar">
              <div className="sidebar-brand">
                <img src="/logo-dwcOvaWw.png" alt="" />
                HIS.pro
              </div>
              {['Overview', 'Appointments', 'Patients', 'Billing', 'Reports'].map(
                (item, index) => (
                  <span key={item} className={index === 0 ? 'active' : ''}>
                    {item}
                  </span>
                ),
              )}
            </div>

            <div className="dashboard-main">
              <div className="dashboard-top">
                <strong>Overview</strong>
                <span>Today</span>
              </div>

              <div className="metric-grid">
                <div>
                  <span>Appointments</span>
                  <strong>32</strong>
                  <small>+12%</small>
                </div>
                <div>
                  <span>Patients seen</span>
                  <strong>28</strong>
                  <small>+8%</small>
                </div>
                <div>
                  <span>Revenue</span>
                  <strong>N420k</strong>
                  <small>+18%</small>
                </div>
              </div>

              <div className="flow-panel">
                <div className="panel-label">
                  <HeartPulse size={15} aria-hidden="true" />
                  Patient flow
                </div>
                <div className="flow-chart">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>

              <div className="activity-grid">
                <div className="donut-card">
                  <div className="donut" />
                  <span>Department load</span>
                </div>
                <div className="activity-list">
                  <span>Lab result uploaded</span>
                  <span>Payment received</span>
                  <span>Doctor assigned</span>
                </div>
              </div>
            </div>
          </div>

          <div className="side-card record-card">
            <div className="mini-card-title">
              <UsersRound size={15} aria-hidden="true" />
              Patient record
            </div>
            <strong>John Doe</strong>
            <span>Male - 42 yrs</span>
            <div className="record-lines">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </section>

      <section className="trusted-section" aria-labelledby="trusted-title">
        <div className="trusted-copy">
          <p>Trusted by care teams</p>
          <h2 id="trusted-title">Built with serious healthcare facilities in mind.</h2>
          <span>
            From appointment desks to clinical records and revenue operations,
            HIS.pro is shaped around the rhythm of real hospital work.
          </span>
        </div>

        <div className="trusted-panel" aria-label="Trusted healthcare facilities">
          <div className="trusted-logo-card buth-card">
            <img src="/buth-ori.png" alt="BUTH" />
          </div>
          <div className="trusted-logo-card q-life-card">
            <img src="/q-life-ori.png" alt="Q-Life" />
          </div>
        </div>
      </section>

      <section className="overview-section" aria-labelledby="overview-title">
        <div className="overview-heading">
          <span>Product overview</span>
          <h2 id="overview-title">
            Everything your facility needs. One connected workspace.
          </h2>
          <p>
            HIS.pro keeps clinical, administrative, and financial teams working
            from the same source of truth without slowing down the front desk.
          </p>
        </div>

        <div className="overview-showcase">
          <div className="module-list" aria-label="HIS.pro modules">
            {productModules.map((module, index) => {
              const Icon = module.icon

              return (
                <article
                  className={index === 0 ? 'module-card active' : 'module-card'}
                  key={module.title}
                >
                  <span className="module-icon">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{module.title}</h3>
                    <p>{module.body}</p>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="overview-workspace" aria-label="HIS.pro workspace preview">
            <aside className="workspace-nav">
              <div className="workspace-logo">
                <img src="/logo-dwcOvaWw.png" alt="" />
                HIS.pro
              </div>
              {['Dashboard', 'Patients', 'Appointments', 'Billing', 'Reports'].map(
                (item, index) => (
                  <span key={item} className={index === 0 ? 'active' : ''}>
                    {item}
                  </span>
                ),
              )}
            </aside>

            <div className="workspace-main">
              <div className="workspace-topbar">
                <div>
                  <strong>Good morning, Dr. Amina</strong>
                  <span>Here is today's facility pulse</span>
                </div>
                <div className="workspace-search">
                  <Search size={14} aria-hidden="true" />
                  Search patients, visits...
                </div>
              </div>

              <div className="workspace-metrics">
                <div>
                  <span>Appointments</span>
                  <strong>32</strong>
                  <small>+12% from yesterday</small>
                </div>
                <div>
                  <span>Patients seen</span>
                  <strong>28</strong>
                  <small>+8% from yesterday</small>
                </div>
                <div>
                  <span>Pending results</span>
                  <strong>14</strong>
                  <small>Needs review</small>
                </div>
              </div>

              <div className="workspace-panels">
                <div className="workspace-chart-card">
                  <div className="workspace-card-title">
                    <HeartPulse size={15} aria-hidden="true" />
                    Outpatient visits
                  </div>
                  <div className="workspace-line-chart">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                </div>

                <div className="workspace-activity-card">
                  <div className="workspace-card-title">
                    <ListChecks size={15} aria-hidden="true" />
                    Recent activity
                  </div>
                  <span>Lab result uploaded for Mary Johnson</span>
                  <span>Payment received from Ahmed Musa</span>
                  <span>Appointment booked by Grace Okafor</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="overview-outcomes" aria-label="Product outcomes">
          <div>
            <span>
              <UserRoundPlus size={18} aria-hidden="true" />
            </span>
            <strong>2x</strong>
            <p>faster patient throughput</p>
          </div>
          <div>
            <span>
              <Clock3 size={18} aria-hidden="true" />
            </span>
            <strong>30%</strong>
            <p>less administrative workload</p>
          </div>
          <div>
            <span>
              <ShieldCheck size={18} aria-hidden="true" />
            </span>
            <strong>Ready</strong>
            <p>for secure healthcare operations</p>
          </div>
        </div>
      </section>

      <section className="modules-section" id="modules" aria-labelledby="modules-title">
        <div className="modules-intro">
          <span>Modules</span>
          <h2 id="modules-title">One system for every team.</h2>
          <p>
            HIS.pro brings patient-facing, clinical, administrative, and
            finance work together so teams can move with confidence.
          </p>

          <div className="module-tabs" aria-label="Module categories">
            {moduleTabs.map((tab) => (
              <button
                aria-pressed={activeModuleTab === tab}
                className={activeModuleTab === tab ? 'active' : ''}
                key={tab}
                onClick={() => setActiveModuleTab(tab)}
                type="button"
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="modules-layout">
          <aside className="modules-side">
            <h3>A complete ecosystem for healthcare operations.</h3>
            <p>
              Start with the essentials, then add the modules your facility
              needs as processes mature.
            </p>
            <a href="/about">
              See how it works
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </aside>

          <div className="modules-grid" aria-label="HIS.pro module catalog">
            {visibleModules.map((module) => {
              const Icon = module.icon

              return (
                <article className="catalog-card" key={module.title}>
                  <span>
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3>{module.title}</h3>
                  <p>{module.body}</p>
                  <a href="/about">
                    Learn more
                    <ArrowRight size={13} aria-hidden="true" />
                  </a>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="workflow-section" aria-labelledby="workflow-title">
        <div className="workflow-heading">
          <span>How it works</span>
          <h2 id="workflow-title">Go live without the chaos.</h2>
          <p>
            A guided rollout path that helps your team configure HIS.pro,
            migrate core records, and start using it with confidence.
          </p>
        </div>

        <div className="workflow-steps" aria-label="HIS.pro setup steps">
          {workflowSteps.map((step, index) => {
            const Icon = step.icon
            const stepNumber = String(index + 1).padStart(2, '0')

            return (
              <article className="workflow-step" key={step.title}>
                <span className="step-number">{stepNumber}</span>
                <span className="step-icon">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="pricing-section" id="pricing" aria-labelledby="pricing-title">
        <div className="pricing-heading">
          <span>Best pricing</span>
          <h2 id="pricing-title">Transparent Pricing</h2>
          <p>
            Choose the plan that fits your healthcare management goals. No
            hidden fees, just powerful features.
          </p>
        </div>

        <div className="billing-toggle" aria-label="Billing period">
          <span>Monthly</span>
          <button type="button" aria-pressed="true">
            <span />
          </button>
          <span>Yearly</span>
          <strong>Save 20%</strong>
        </div>

        <div className="pricing-grid">
          {pricingPlans.map((plan) => {
            return (
              <article
                className={plan.featured ? 'pricing-card featured' : 'pricing-card'}
                key={plan.name}
              >
                <div className="plan-badge">{plan.badge}</div>

                <div className="pricing-card-top">
                  <div>
                    <h3>{plan.name}</h3>
                    <p>{plan.note}</p>
                  </div>
                </div>

                <div className="pricing-price">
                  <strong>{plan.price}</strong>
                  {plan.cadence ? <span>{plan.cadence}</span> : null}
                </div>

                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={15} aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  className="pricing-cta"
                  href={
                    plan.name === 'Advanced'
                      ? 'mailto:sales@his.pro'
                      : 'mailto:hello@his.pro'
                  }
                >
                  {plan.cta}
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </article>
            )
          })}
        </div>
      </section>

      <section className="faq-section" id="faq" aria-labelledby="faq-title">
        <div className="faq-heading">
          <span>FAQ</span>
          <h2 id="faq-title">Questions before you go live?</h2>
          <p>
            A few practical answers for facility owners, administrators, and
            clinical teams evaluating HIS.pro.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0}>
              <summary>
                {faq.question}
                <ChevronDown className="faq-chevron" size={19} aria-hidden="true" />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="final-cta" aria-labelledby="final-cta-title">
        <span>Ready when your team is</span>
        <h2 id="final-cta-title">Bring your facility onto one calm system.</h2>
        <p>
          Start with the workflows you need today, then scale HIS.pro across
          departments as your operations grow.
        </p>
        <div>
          <a className="hero-primary" href="mailto:hello@his.pro">
            Get started
            <ArrowRight size={17} aria-hidden="true" />
          </a>
          <a className="hero-secondary" href="mailto:sales@his.pro">
            Talk to sales
          </a>
        </div>
      </section>
    </main>
  )
}
