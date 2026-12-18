import type { ReactNode } from "react";
import GradientDefs from "./GradientDefs";
import ScrollMotion from "./ScrollMotion";

// Page wrapper for the v2 light pages: scopes the entrance-motion system (.tg-motion), keeps
// content visible without JS (noscript + 4s failsafe) and mounts the shared SVG gradient defs.
// The fixed header's in-flow spacer already offsets the page, so no top padding here.
const PRE_ENTER = `document.querySelector('.tg-motion')?.classList.add('tg-js');setTimeout(function(){if(!window.__tgReady){document.querySelector('.tg-motion')?.classList.remove('tg-js')}},4000);`;

export default function MotionShell({ children }: { children: ReactNode }) {
  return (
    <main suppressHydrationWarning className="tg-motion relative overflow-x-clip">
      <noscript>
        <style>{`[data-tg]{opacity:1!important;transform:none!important}.tg-rv{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <script dangerouslySetInnerHTML={{ __html: PRE_ENTER }} />
      <GradientDefs />
      <ScrollMotion />
      {children}
    </main>
  );
}
