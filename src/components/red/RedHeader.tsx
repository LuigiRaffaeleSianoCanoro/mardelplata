import { IS_MOCK } from "@/lib/devMock";
import type { ReactNode } from "react";
import DirectoryHero from "@/components/discovery/DirectoryHero";

interface RedHeaderProps {
  eyebrow: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}

export default function RedHeader(props: RedHeaderProps) {
  return (
    <>
      <DirectoryHero {...props} photo="meetup" />
      {IS_MOCK && <p className="mb-4 font-mono text-sm">Vista de desarrollo con datos de prueba</p>}
    </>
  );
}
