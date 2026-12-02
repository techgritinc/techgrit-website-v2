"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Button from "@/components/ui/Button";
import { useCookieSettings } from "./CookieSettingsProvider";
import {
  CONSENT_COOKIE,
  getCookie,
  writeConsentPreferences,
  type CookiePreferences,
} from "@/lib/cookie-consent";
import type { CookieBannerData } from "@/cms/types/cookie-types";

const CookieSettingsModal = dynamic(() => import("./CookieSettingsModal"), { ssr: false });

export default function CookieBannerClient({ data }: { data: CookieBannerData }) {
  const [visible, setVisible] = useState(false);
  const { isOpen: settingsOpen, open: openSettings, close: closeSettings } = useCookieSettings();

  useEffect(() => {
    const checkConsent = () => {
      if (!getCookie(CONSENT_COOKIE)) {
        setVisible(true);
      }
    };
    checkConsent();
  }, []);

  const handleAccept = () => {
    writeConsentPreferences({ marketing: true, functional: true, analytics: true });
    setVisible(false);
  };

  const handleSaveSettings = (preferences: CookiePreferences) => {
    writeConsentPreferences(preferences);
    setVisible(false);
    closeSettings();
  };

  return (
    <>
      {visible && (
        <div
          data-rise
          role="region"
          aria-label="Cookie consent"
          className="fixed inset-x-0 bottom-0 z-[var(--z-dropdown)] border-t border-border-16 bg-raised px-5 py-5 sm:px-9"
        >
          <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <p className="m-0 text-14-5-cookie leading-[1.6] text-secondary sm:max-w-[640px] lg:max-w-none lg:whitespace-nowrap">
              {data.message}
            </p>
            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
              <Button variant="ghost" size="sm" onClick={openSettings} className="!px-5 !py-3 !text-15 !font-semibold !leading-6 justify-center">
                {data.declineLabel}
              </Button>
              <Button variant="primary" size="sm" onClick={handleAccept} className="!bg-brand-70 !px-5 !py-3 !text-15 !font-semibold !leading-6 justify-center">
                {data.acceptLabel}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Mounted only while open: next/dynamic fetches its chunk on first render, so an
          always-rendered modal would download it on every page load instead of on click. */}
      {settingsOpen && (
        <CookieSettingsModal
          isOpen={settingsOpen}
          onClose={closeSettings}
          onSave={handleSaveSettings}
          title={data.settingsTitle}
          saveLabel={data.saveLabel}
          options={data.options}
        />
      )}
    </>
  );
}
