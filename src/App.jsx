import {Sidebar} from './components/Sidebar.jsx';
import {Topbar} from './components/Topbar.jsx';
import {OverviewCard} from './components/OverviewCard.jsx';
import {ClientCards} from './components/ClientCards.jsx';
import {CampaignsList} from './components/CampaignsList.jsx';
import {AttentionPanel} from './components/AttentionPanel.jsx';
import {Pipeline} from './components/Pipeline.jsx';

export default function App() {
  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <Topbar />
        <OverviewCard />
        <ClientCards />
        <div className="col-2">
          <CampaignsList />
          <AttentionPanel />
        </div>
        <Pipeline />
        <div className="notes">
          <div><b>Visual direction · v1</b></div>
          <div><span className="dot accent" />Accent: teal (oklch 0.55 / 0.13 / 195)</div>
          <div><span className="dot warn" />Warn: amber</div>
          <div><span className="dot ok" />Success: sage green</div>
          <div>Type: Inter Tight + Inter + JetBrains Mono</div>
          <div>Modules included: Overview, Clients, Campaigns, Attention, Pipeline.</div>
        </div>
      </main>
    </div>
  );
}
