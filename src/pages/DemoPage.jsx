import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { DEMO_COMPONENTS } from '../demos/registry';
import CustomTemplateDemo from '../demos/CustomTemplateDemo';
import { getAllClients } from '../utils/clientStorage';

export default function DemoPage() {
  const { slug } = useParams();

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
      <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center text-[#0a2540]">
        <div className="max-w-md space-y-4 rounded-xl border border-[#0a2540]/12 bg-[#f8fafd] p-8">
          <AlertCircle className="mx-auto h-10 w-10 text-amber-600" />
          <h1 className="text-2xl font-bold text-[#0a2540]">Client Demo Not Found</h1>
          <p className="text-sm text-[#425466]">
            No demo is currently registered at{' '}
            <code className="font-mono text-[#2f80ed]">/demos/{slug}</code>.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#0a2540] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2f80ed]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Jervix Hub</span>
          </Link>
        </div>
      </div>
    );
  }

  const SpecificDemo = DEMO_COMPONENTS[client.slug];

  return (
    <div className="w-full">
      {SpecificDemo ? <SpecificDemo client={client} /> : <CustomTemplateDemo client={client} />}
    </div>
  );
}
