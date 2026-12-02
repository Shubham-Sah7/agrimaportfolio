"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { PROOF_OF_WORK, type ProofOfWorkItem } from "@/lib/agrima-data";

interface PortfolioContextValue {
  isAppLoaded: boolean;
  markAppLoaded: () => void;

  activeProof: ProofOfWorkItem | null;
  openProofById: (id: string) => void;
  closeProof: () => void;

  isTalkDrawerOpen: boolean;
  openTalkDrawer: () => void;
  closeTalkDrawer: () => void;

  isMobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;

  isTasteMode: boolean;
  toggleTasteMode: () => void;

  cursorHoverLabel: string | null;
  setCursorHoverLabel: (label: string | null) => void;

  isCursorHidden: boolean;
  setIsCursorHidden: (hidden: boolean) => void;
}

const KaroContext = createContext<PortfolioContextValue | null>(null);

export function KaroProvider({ children }: { children: React.ReactNode }) {
  const [isAppLoaded, setIsAppLoaded] = useState(false);
  const [activeProof, setActiveProof] = useState<ProofOfWorkItem | null>(null);
  const [isTalkDrawerOpen, setIsTalkDrawerOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isTasteMode, setIsTasteMode] = useState(false);
  const [cursorHoverLabel, setCursorHoverLabel] = useState<string | null>(null);
  const [isCursorHidden, setIsCursorHidden] = useState(false);

  const markAppLoaded = useCallback(() => setIsAppLoaded(true), []);

  const openProofById = useCallback((id: string) => {
    const found = PROOF_OF_WORK.find((p) => p.id === id);
    if (found) {
      setTalkDrawerOpenSafe();
      setMobileMenuCloseSafe();
      setActiveProof(found);
    }

    function setTalkDrawerOpenSafe() {
      setIsTalkDrawerOpen(false);
    }
    function setMobileMenuCloseSafe() {
      setIsMobileMenuOpen(false);
    }
  }, []);

  const closeProof = useCallback(() => setActiveProof(null), []);

  const openTalkDrawer = useCallback(() => {
    setActiveProof(null);
    setIsMobileMenuOpen(false);
    setIsTalkDrawerOpen(true);
  }, []);

  const closeTalkDrawer = useCallback(() => setIsTalkDrawerOpen(false), []);

  const toggleMobileMenu = useCallback(() => {
    setActiveProof(null);
    setIsTalkDrawerOpen(false);
    setIsMobileMenuOpen((v) => !v);
  }, []);

  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  const toggleTasteMode = useCallback(() => setIsTasteMode((v) => !v), []);

  const value = useMemo<PortfolioContextValue>(
    () => ({
      isAppLoaded,
      markAppLoaded,
      activeProof,
      openProofById,
      closeProof,
      isTalkDrawerOpen,
      openTalkDrawer,
      closeTalkDrawer,
      isMobileMenuOpen,
      toggleMobileMenu,
      closeMobileMenu,
      isTasteMode,
      toggleTasteMode,
      cursorHoverLabel,
      setCursorHoverLabel,
      isCursorHidden,
      setIsCursorHidden,
    }),
    [
      isAppLoaded,
      markAppLoaded,
      activeProof,
      openProofById,
      closeProof,
      isTalkDrawerOpen,
      openTalkDrawer,
      closeTalkDrawer,
      isMobileMenuOpen,
      toggleMobileMenu,
      closeMobileMenu,
      isTasteMode,
      toggleTasteMode,
      cursorHoverLabel,
      isCursorHidden,
    ]
  );

  return <KaroContext.Provider value={value}>{children}</KaroContext.Provider>;
}

export function useKaro() {
  const ctx = useContext(KaroContext);
  if (!ctx) {
    throw new Error("useKaro must be used inside <KaroProvider>");
  }
  return ctx;
}
