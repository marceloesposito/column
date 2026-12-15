// Barra in alto: il nome del foglio a sinistra (un clic per cambiarlo), al centro il posto per la
// barretta quando la si aggancia, a destra (Windows e Linux) riduci e chiudi. Il "?" delle scorciatoie,
// in un cerchietto, sta nell'angolo in alto a destra sul Mac e accanto al nome altrove. Sullo stesso fondo del
// testo, fa anche da barra del titolo. Tabula e Palimpsestus stanno sui bordi; il resto per nome (⌘K).
import { useEffect, useRef, useState } from 'react';
import { History } from 'lucide-react';
import { useColumn, sheetTitle } from './store';
import { WindowControls, customTitleBar } from './WindowControls';
import { isMac } from './keys';
import { CmdButton, commandTitle } from './FloatingBar';
import { useUi } from './ui';
import { t, useLang } from '../i18n';
import { platform } from '../platform';

/** Il nome del foglio: un clic lo rende modificabile; Invio o clic fuori salvano, Esc annulla. */
function SheetName() {
  const sheet = useColumn((s) => s.sheet);
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState('');
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (editing) input.current?.select();
  }, [editing]);
  if (!sheet) return null;
  const title = sheetTitle(sheet);
  const commit = () => {
    setEditing(false);
    const v = value.trim();
    if (v !== title) useColumn.getState().setMeta({ name: v });
  };
  return editing ? (
    <input
      ref={input}
      className="fx-name fx-name--edit"
      value={value}
      aria-label={t('cmd.sheet.rename')}
      placeholder={t('sheet.untitled')}
      onChange={(e) => setValue(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === 'Enter') commit();
        else if (e.key === 'Escape') setEditing(false);
      }}
    />
  ) : (
    <button
      className="fx-name"
      data-cmd="sheet.rename"
      title={commandTitle('sheet.rename')}
      onClick={() => {
        setValue(sheet.meta.name || title);
        setEditing(true);
      }}
    >
      {title}
    </button>
  );
}

/** Accanto al nome, finche' il pezzo non ha un file: un promemoria, non un controllo. */
function Unsaved() {
  const has = useColumn((s) => !!s.sheet && !s.path);
  return has ? (
    <span className="fx-unsaved" title={t('sheet.unsavedHint')}>
      {t('sheet.unsaved')}
    </span>
  ) : null;
}

/** Apri recente: l'orologio accanto al nome apre il pannello dei pezzi scritti di recente. */
function RecentButton() {
  const on = useColumn((s) => s.app.panel === 'sheets');
  return (
    <CmdButton id="panel.sheets" className="fx-recent-btn" pressed={on}>
      <History size={15} />
    </CmdButton>
  );
}

/** "?" in un cerchietto: apre e chiude il foglio delle scorciatoie in basso. */
function HelpButton() {
  const on = useUi((s) => s.shortcuts);
  return (
    <CmdButton id="app.help" className={`fx-help-btn ${isMac ? 'fx-help-btn--corner' : ''}`} pressed={on}>
      ?
    </CmdButton>
  );
}

/** `bare`: solo trascinamento e controlli della finestra (schermate d'avvio). */
export function Header({ bare = false }: { bare?: boolean }) {
  useLang();
  const macOverlay = isMac && platform.kind === 'tauri';
  return (
    <header className={`fx-header ${macOverlay ? 'is-mac' : ''}`} data-tauri-drag-region>
      <div className="fx-header__left" data-tauri-drag-region>
        {!bare && <SheetName />}
        {!bare && <Unsaved />}
        {!bare && <RecentButton />}
        {!bare && !isMac && <HelpButton />}
      </div>
      {/* centrato sulla finestra intera, non sullo spazio rimasto */}
      <div id="fx-dock" className="fx-header__center" data-tauri-drag-region />
      {!bare && isMac && <HelpButton />}
      {customTitleBar && <WindowControls />}
    </header>
  );
}
