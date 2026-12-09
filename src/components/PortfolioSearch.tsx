import { useEffect, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command";

const destinations = [
  { id: "referenzen", title: "Referenzprojekte", terms: "User-Aid Punzenverzeichnis Kunden Live" },
  { id: "ueber", title: "Über mich", terms: "Erfahrung Werdegang CEO Marcel Zimmermann" },
  { id: "projekte", title: "Alle Projekte", terms: "Erebos Helvetica Software SaaS Portfolio" },
  { id: "skills", title: "Skills & Technologien", terms: "React Flutter Swift Python" },
  { id: "firma", title: "Zimmermann Digital Solutions", terms: "Firma Unternehmen Entwicklung" },
  { id: "kontakt", title: "Kontakt aufnehmen", terms: "Anfrage Zusammenarbeit Recruiter" },
];

export default function PortfolioSearch() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(previous => !previous);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return <>
    <Button variant="ghost" size="icon" className="min-h-11 min-w-11" onClick={() => setOpen(true)} aria-label="Portfolio durchsuchen" title="Portfolio durchsuchen">
      <Search aria-hidden="true" />
    </Button>
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-lg overflow-hidden p-0">
        <DialogTitle className="sr-only">Portfolio durchsuchen</DialogTitle>
        <DialogDescription className="sr-only">Bereich auswählen und direkt öffnen.</DialogDescription>
        <Command>
          <CommandInput placeholder="Was interessiert dich?" aria-label="Portfolio durchsuchen" className="pr-12" />
          <CommandList>
            <CommandEmpty>Kein passender Bereich gefunden.</CommandEmpty>
            <CommandGroup heading="Entdecken">
              {destinations.map(destination => <CommandItem key={destination.id} value={`${destination.title} ${destination.terms}`} className="min-h-12 cursor-pointer gap-3 px-4" onSelect={() => {
                setOpen(false);
                window.setTimeout(() => {
                  const target = document.getElementById(destination.id);
                  if (!target) return;
                  target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
                  target.tabIndex = -1;
                  target.focus({ preventScroll: true });
                }, 180);
              }}>
                <span className="flex-1">{destination.title}</span><ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              </CommandItem>)}
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  </>;
}