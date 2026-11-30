import { useEffect, useState } from 'react';
import logo from '../../assets/images/logo.png';
import emblem from './emblem.png';
import AdminIcon from './AdminIcon.jsx';
import { workspaces } from './workspaces.js';

const roles = Object.entries(workspaces);
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const volumes = [18.8, 27.1, 23.2, 32.1, 27.6, 36.2, 21.4];
const chartPoints = volumes.map((value, index) => [52 + index * 115, 151 - value * 3.3]);
const chartPath = chartPoints
  .map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${x} ${y}`)
  .join(' ');
const statusTone = {
  Delivered: 'complete',
  Operational: 'complete',
  'Ready to reconcile': 'complete',
  Scheduled: 'scheduled',
};

function SignIn({ onPreview }) {
  const [role, setRole] = useState('overview');
  return (
    <main className="admin-login">
      <div className="admin-login__scene" />
      <a className="admin-login__home" href="../">
        ← Public website
      </a>
      <div className="admin-login__card">
        <img
          className="admin-login__emblem"
          src={emblem}
          alt="Zimele Energy"
          width="50"
          height="50"
        />
        <h1>Sign in to Zimele</h1>
        <p className="admin-login__intro">Use your work account to access your workspace.</p>
        <fieldset className="admin-login__fields" disabled>
          <legend className="sr-only">Sign-in design</legend>
          <label>
            Work email
            <span className="admin-login__input">
              <AdminIcon name="mail" />
              <input type="email" placeholder="name@company.co.za" />
            </span>
          </label>
          <label>
            Password
            <span className="admin-login__input">
              <AdminIcon name="lock" />
              <input type="password" placeholder="Enter your password" />
              <AdminIcon name="eye" />
            </span>
          </label>
          <span className="admin-login__forgot">Forgot password?</span>
          <button className="button button--dark admin-login__submit" type="button">
            Sign in <AdminIcon name="arrow" />
          </button>
        </fieldset>
        <form
          className="admin-demo"
          onSubmit={(event) => {
            event.preventDefault();
            onPreview(role);
          }}
        >
          <p>Sign-in preview · Demo roles use sample data</p>
          <label htmlFor="demo-role">Preview a role</label>
          <select id="demo-role" value={role} onChange={(event) => setRole(event.target.value)}>
            {roles.map(([key, workspace]) => (
              <option value={key} key={key}>
                {workspace.role}
              </option>
            ))}
          </select>
          <button type="submit" className="button">
            Open demo <AdminIcon name="arrow" />
          </button>
        </form>
      </div>
      <span className="admin-login__caption">Zimele Energy Group</span>
    </main>
  );
}

function DeliveryChart() {
  return (
    <section className="admin-panel admin-chart" aria-labelledby="admin-chart-title">
      <div className="admin-panel__head">
        <div>
          <h2 id="admin-chart-title">Diesel delivered</h2>
          <p>Daily volume in kilolitres</p>
        </div>
        <span className="admin-period">Last 7 days</span>
      </div>
      <svg viewBox="0 0 780 184" role="img" aria-labelledby="admin-delivery-trend">
        <title id="admin-delivery-trend">
          {days.map((day, i) => `${day} ${volumes[i]} kilolitres`).join(', ')}
        </title>
        <defs>
          <linearGradient id="admin-area" x2="0" y2="1">
            <stop stopColor="#f5b800" stopOpacity=".31" />
            <stop offset="1" stopColor="#f5b800" stopOpacity=".01" />
          </linearGradient>
        </defs>
        {[40, 30, 20, 10, 0].map((tick) => {
          const y = 151 - tick * 3.3;
          return (
            <g key={tick}>
              <line x1="42" x2="760" y1={y} y2={y} />
              <text x="33" y={y + 4} textAnchor="end">
                {tick}
              </text>
            </g>
          );
        })}
        <path d={`${chartPath} L742 151 H52 Z`} fill="url(#admin-area)" />
        <path
          d={chartPath}
          fill="none"
          stroke="var(--gold)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {chartPoints.map(([x, y], index) => (
          <g key={days[index]}>
            <circle cx={x} cy={y} r="3.2" fill="var(--gold)" />
            <text x={x} y="176" textAnchor="middle">
              {days[index]}
            </text>
          </g>
        ))}
      </svg>
    </section>
  );
}

function Attention({ items }) {
  return (
    <section className="admin-panel admin-attention" aria-labelledby="admin-attention-title">
      <div className="admin-panel__head">
        <div>
          <h2 id="admin-attention-title">Needs attention</h2>
          <p>Items awaiting follow-up</p>
        </div>
      </div>
      <ul>
        {items.map(([title, detail, time, icon]) => (
          <li key={title}>
            <span className="admin-alert-icon">
              <AdminIcon name={icon} />
            </span>
            <div>
              <strong>{title}</strong>
              <small>{detail}</small>
            </div>
            <span className="admin-alert-time">{time}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function RecordTable({ workspace }) {
  return (
    <section className="admin-panel admin-records" aria-labelledby="admin-record-title">
      <div className="admin-panel__head">
        <h2 id="admin-record-title">{workspace.tableTitle}</h2>
      </div>
      <div
        className="admin-table-scroll"
        role="region"
        aria-labelledby="admin-record-title"
        tabIndex="0"
      >
        <table>
          <thead>
            <tr>
              {workspace.columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {workspace.rows.map(([id, ...cells]) => (
              <tr key={id}>
                <th scope="row">{id}</th>
                {cells.map((cell, index) => (
                  <td key={workspace.columns[index + 1]}>
                    {index === cells.length - 1 ? (
                      <span className={`admin-status ${statusTone[cell] ?? ''}`}>{cell}</span>
                    ) : (
                      cell
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Workspace({ role, onRoleChange, onExit }) {
  const workspace = workspaces[role];
  const overview = role === 'overview';
  const railItems = [
    ['workspace-overview', 'Workspace overview', 'grid'],
    ['workspace-records', workspace.tableTitle, overview ? 'folder' : workspace.icon],
    ['workspace-alerts', 'Needs attention', 'activity'],
  ];
  const [activeSection, setActiveSection] = useState(railItems[0][0]);

  function jumpTo(section) {
    const target = document.getElementById(section);
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'nearest' });
    setActiveSection(section);
  }

  return (
    <div className="admin-workspace">
      <header className="admin-top">
        <a href="../" aria-label="Zimele public website">
          <img src={logo} alt="Zimele Energy" width="130" height="42" />
        </a>
        <nav aria-label="Demo role navigation" className="admin-nav">
          {roles.map(([key, option]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setActiveSection(railItems[0][0]);
                onRoleChange(key);
              }}
              aria-pressed={role === key}
            >
              <AdminIcon name={option.icon} />
              {option.nav}
            </button>
          ))}
        </nav>
        <button className="admin-exit" type="button" onClick={onExit}>
          Back to sign-in
        </button>
      </header>
      <div className="admin-layout">
        <nav className="admin-rail" aria-label="Workspace sections">
          {railItems.map(([section, label, icon]) => (
            <button
              type="button"
              key={section}
              title={label}
              aria-label={label}
              aria-current={activeSection === section ? 'location' : undefined}
              onClick={() => jumpTo(section)}
            >
              <AdminIcon name={icon} />
            </button>
          ))}
        </nav>
        <main className="admin-content">
          <header className="admin-overview-head" id="workspace-overview" tabIndex="-1">
            <div>
              <span className="admin-role">{workspace.role}</span>
              <h1>{workspace.title}</h1>
              <p>{workspace.description}</p>
            </div>
            <div className="admin-meta">
              <span>Sample data</span>
              <span className="admin-period">
                <AdminIcon name="calendar" />
                9–15 Nov 2026
              </span>
            </div>
          </header>
          <div className="admin-metrics">
            {workspace.stats.map(([title, value, detail, icon]) => (
              <article className="admin-panel admin-metric" key={title}>
                <div>
                  {title}
                  <AdminIcon name={icon} />
                </div>
                <strong>{value}</strong>
                <small>{detail}</small>
              </article>
            ))}
          </div>
          <div className={`admin-middle ${overview ? '' : 'admin-middle--role'}`}>
            {overview && <DeliveryChart />}
            <div id="workspace-alerts" tabIndex="-1">
              <Attention items={workspace.attention} />
            </div>
          </div>
          <div id="workspace-records" tabIndex="-1">
            <RecordTable workspace={workspace} />
          </div>
        </main>
      </div>
    </div>
  );
}

export default function AdminApp() {
  const [role, setRole] = useState(null);

  useEffect(() => {
    const heading = document.querySelector('main h1');
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }, [role]);

  return role ? (
    <Workspace role={role} onRoleChange={setRole} onExit={() => setRole(null)} />
  ) : (
    <SignIn onPreview={setRole} />
  );
}
