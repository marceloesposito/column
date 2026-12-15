# Storia delle versioni

Tutte le modifiche di Column. Fino al 26/10/2026 Column viveva sul ramo `column` della repo
`marceloesposito/alexandria`, da cui eredita la storia git; i numeri delle PR fino alla #56 sono
quelli di alexandria.

---

## 0.1.0 — in corso (prima Folium)

App sorella portable di Alexandria (piano in `docs/COLUMN.md`): un pezzo indipendente `.clmn`,
barra in alto da 40 px, barretta flottante, Queries col clic destro, timer pomodoro, Clips
gravitazionali accanto al testo, Editions ad albero, export .docx con commenti, Markdown e PDF, Porta in un
Compendium. Eseguibile di 5,9 MB. Il 18/10/2026 Folium diventa Column, con il glossario di redazione
(Piece, Copy, Clips, Editions, Queries, Rundown, Typewriter; il timer resta timer pomodoro) e il coltello nei Clips; i
vecchi `.folium` si aprono ancora. Il 26/10 il confine di pagina diventa una linea continua centrata fra le righe, con il numero di pagina nel margine. Sempre il 26/10: due salvataggi dello stesso Piece insieme non si accavallano piu' (davano "The Piece cannot be saved: No such file or directory"). Sempre il 26/10 Column lascia il ramo `column` di alexandria per questa repo, con tutta la storia. Sempre il 26/10 Salva come diventa una finestra (come in AutoCAD): si sceglie il formato (pezzo `.clmn`, Word, Markdown o PDF) e se salvare solo una copia; fuori dal `.clmn` un avviso dice che si perdono i collegamenti di Clips, Editions e Queries. Il menu Esporta tiene solo Salva come e Porta in un Compendium. Sempre il 26/10 un "?" in un cerchietto (nell'angolo in alto a destra sul Mac, accanto al nome del pezzo su Windows) o F1 apre dal fondo della finestra il foglio di tutte le scorciatoie da tastiera, a gruppi (come in Figma); prende il posto della finestra Aiuto. Sempre il 26/10 nei Clips si incolla (Cmd/Ctrl+V) e si trascina dentro di tutto: immagini e screenshot, file di testo, link e testo diventano blocchi da soli; i link di YouTube, Spotify, Wikipedia, X, mappe, PDF e altri diventano schede embed fatte in casa, senza rete e senza dipendenze nuove.
 Il 28/10 le Editions si compattano: pannello piu' stretto all'apertura (23% dello spazio invece del 42%), albero piu' fitto e anteprima piu' piccola che non esce dal pannello. Sempre il 28/10 il confine di pagina (linea e numero nel margine) si vede solo se "Pagine" e' selezionato nel contatore. Sempre il 28/10 le Editions restano strette anche per chi aveva gia' lo stato salvato col vecchio posto di partenza (42%): quel posto, se mai spostato a mano, passa al nuovo. Il 26/11 una fonte (un link dei Clips) trascinata nel testo diventa una nota a piè di pagina invece di un link nel corpo: richiamo numerato nel punto del rilascio e, nella nota, titolo e indirizzo; le note compaiono numerate in fondo al Copy (anche nella stampa PDF, un clic le modifica), nel .docx sono note di Word e nel Markdown `[^n]`. Il nome del pezzo non prende piu' i richiami delle note. Il 15/12 un tasto "Apri recente" (icona orologio accanto al nome, anche ⌘/Ctrl+Maiusc+E) apre il pannello dei Piece scritti di recente.
