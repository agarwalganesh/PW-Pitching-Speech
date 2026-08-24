import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { PitchBuilderWizard } from '../components/pitch/PitchBuilderWizard';

export function PitchBuilderPage() {
  const [searchParams] = useSearchParams();
  const verticalId = searchParams.get('verticalId');
  const leadId = searchParams.get('leadId');

  return (
    <div className="space-y-6">
      <PitchBuilderWizard
        preselectedVerticalId={verticalId}
        preselectedLead={leadId ? { id: leadId } : null}
      />
    </div>
  );
}
