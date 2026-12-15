import { useState } from 'react';
import BillOfMaterials from './components/BillOfMaterials.jsx';
import ConfigurationPanel from './components/ConfigurationPanel.jsx';
import GainControls from './components/GainControls.jsx';
import Header from './components/Header.jsx';
import Oscilloscope from './components/Oscilloscope.jsx';
import SchematicPanel from './components/SchematicPanel.jsx';
import { usePidSimulator } from './hooks/usePidSimulator.js';

export default function App() {
  const simulator = usePidSimulator();
  const [activeTab, setActiveTab] = useState('schematic');
  const subtitle = `${simulator.formattedGs} | State-Space RK4 + Real-Time Current Flow`;

  return (
    <>
      <Header
        ctrlType={simulator.state.ctrlType}
        subtitle={subtitle}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onAutoTune={simulator.autoTune}
        onReset={simulator.resetDefaults}
      />
      <main className="flex-1 max-w-[1640px] w-full mx-auto p-3 sm:p-4 flex flex-col gap-4">
        <ConfigurationPanel simulator={simulator} />
        <div className={activeTab === 'bom' ? '' : 'hidden'}>
          <BillOfMaterials
            state={simulator.state}
            components={simulator.components}
            controllerSummary={simulator.controllerSummary}
          />
        </div>
        <div className={activeTab === 'schematic' ? 'grid grid-cols-1 xl:grid-cols-12 gap-4 items-start' : 'hidden'}>
          <div className="xl:col-span-8 flex flex-col gap-3">
            <SchematicPanel
              state={simulator.state}
              components={simulator.components}
              controllerSummary={simulator.controllerSummary}
            />
          </div>
          <div className="xl:col-span-4 flex flex-col gap-4">
            <GainControls state={simulator.state} components={simulator.components} onGainChange={simulator.setGain} />
            <Oscilloscope state={simulator.state} simulation={simulator.simulation} />
          </div>
        </div>
      </main>
    </>
  );
}
