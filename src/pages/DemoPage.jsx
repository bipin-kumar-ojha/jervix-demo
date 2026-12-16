import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import DemoFrameBar from '../components/DemoFrameBar';
import { DEMO_COMPONENTS } from '../demos/registry';
import CustomTemplateDemo from '../demos/CustomTemplateDemo';
import { getAllClients } from '../utils/clientStorage';

export default function DemoPage() {
  const { slug } = useParams();
  const [viewport, setViewport] = useState('desktop');

  const allClients = getAllClients();
  const client = allClients.find((c) => c.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (client) {
      document.title = `${client.clientName} — Jervix Demo`;
    } else {
      document.title = 'Demo Not Found — Jervix';
    }
    return () => {
      document.title = 'Jervix — Client Demo Studio';
    };
  }, [client, slug]);

  if (!client) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#09090B] px-6 text-center text-zinc-100">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 max-w-md space-y-4">
          <AlertCircle className="mx-auto h-10 w-10 text-amber-400" />
          <h1 className="text-2xl font-bold text-white">Client Demo Not Found</h1>
          <p className="text-sm text-zinc-400">
            No demo is currently registered at <code className="text-indigo-300">/demos/{slug}</code>.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Jervix Hub</span>
          </Link>
        </div>
      </div>
    );
  }

  const SpecificDemo = DEMO_COMPONENTS[client.slug];

  const frameClass =
    viewport === 'mobile'
      ? 'mx-auto my-6 w-[390px] max-w-full overflow-hidden rounded-[2rem] border-4 border-zinc-800 shadow-2xl'
      : viewport === 'tablet'
        ? 'mx-auto my-6 w-[768px] max-w-full overflow-hidden rounded-3xl border-4 border-zinc-800 shadow-2xl'
        : 'w-full';

  return (
    <div className={viewport === 'desktop' ? '' : 'min-h-screen bg-zinc-950 py-2 px-4'}>
      <div className={frameClass}>
        {SpecificDemo ? <SpecificDemo client={client} /> : <CustomTemplateDemo client={client} />}
      </div>

      <DemoFrameBar
        currentClient={client}
        allClients={allClients}
        viewport={viewport}
        setViewport={setViewport}
      />
    </div>
  );
}
