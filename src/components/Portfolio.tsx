"use client";

import { useCallback, useState } from "react";
import AvatarGuide from "./AvatarGuide";
import Bento from "./Bento";
import CaseFiles from "./CaseFiles";
import CommandPalette from "./CommandPalette";
import Contact, { Toast, useCopyEmail } from "./Contact";
import Hero from "./Hero";
import MeetMe from "./MeetMe";
import Nav from "./Nav";
import Onboarding from "./Onboarding";
import RecruiterMode from "./RecruiterMode";
import ScrollFX from "./ScrollFX";
import SkillsPhysics from "./SkillsPhysics";

export default function Portfolio() {
  const [recruiter, setRecruiter] = useState(false);
  const [palette, setPalette] = useState(false);
  const [hiringId, setHiringId] = useState("fullstack");
  const { copied, copy } = useCopyEmail();
  const openRecruiter = useCallback(() => setRecruiter(true), []);
  const closeRecruiter = useCallback(() => setRecruiter(false), []);

  return (
    <>
      <ScrollFX />
      <Nav onRecruiter={openRecruiter} onPalette={() => setPalette(true)} />
      <main className="relative z-10">
        <Hero onRecruiter={openRecruiter} />
        <MeetMe />
        <Bento />
        <Onboarding hiringId={hiringId} setHiringId={setHiringId} />
        <SkillsPhysics />
        <CaseFiles />
        <Contact />
      </main>
      <AvatarGuide onRecruiter={openRecruiter} />
      <RecruiterMode open={recruiter} onClose={closeRecruiter} />
      <CommandPalette open={palette} setOpen={setPalette} onRecruiter={openRecruiter} onCopy={copy} />
      <Toast show={copied} text="Email copied to clipboard" />
    </>
  );
}
