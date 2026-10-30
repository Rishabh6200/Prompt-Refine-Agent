"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, Sparkles } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const navLinks = [
   { label: "Editor", href: "#prompt-editor" },
   { label: "History", href: "#prompt-history" },
];

const Navbar = () => {
   const [open, setOpen] = useState(false);

   return (
      <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl supports-backdrop-filter:bg-background/60">
         <nav
            aria-label="Main navigation"
            className="flex h-16 w-full items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-10"
         >
            <Link
               href="/"
               aria-label="Prompt Refine Agent home"
               className="group flex shrink-0 items-center gap-2.5"
            >
               <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/20 transition-transform duration-200 group-hover:scale-105">
                  <Sparkles className="size-5" strokeWidth={2.2} />
               </span>
               <span className="text-lg font-bold tracking-tight">
                  Prompt Refine <span className="text-primary">Agent</span>
               </span>
            </Link>

            <div className="hidden items-center gap-8 md:flex">
               {navLinks.map((link) => (
                  <Link
                     key={link.href}
                     href={link.href}
                     className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                     {link.label}
                  </Link>
               ))}
               <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                  GitHub
               </a>
            </div>

            <div className="flex items-center gap-2">
               <Badge variant="outline" className="hidden items-center gap-1.5 rounded-full border-border/70 bg-muted/40 px-3 py-1.5 text-xs font-medium text-muted-foreground lg:inline-flex">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  Free to use
               </Badge>

               <Link
                  href="#prompt-editor"
                  className={cn(buttonVariants(), "hidden sm:inline-flex gap-2")}>
                  <Sparkles className="size-4" />
                  Try Prompt Refine Agent
                  <ArrowUpRight className="ml-auto size-4" />
               </Link>

               <Sheet open={open} onOpenChange={setOpen}>
                  <SheetTrigger
                     render={
                        <Button
                           variant="ghost"
                           size="icon"
                           className="size-9 md:hidden"
                           aria-label="Open navigation menu">
                           <Menu className="size-5" />
                        </Button>
                     }
                  />

                  <SheetContent
                     side="right"
                     className="flex w-75 flex-col gap-0 border-border bg-background p-0 sm:w-85">
                     <div className="flex items-center border-b border-border/60 px-5 py-4">
                        <Link
                           href="/"
                           onClick={() => setOpen(false)}
                           className="flex items-center gap-2.5">
                           <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                              <Sparkles className="size-4" />
                           </span>
                           <span className="font-bold tracking-tight">Prompt Refine <span className="text-primary">Agent</span></span>
                        </Link>
                     </div>

                     <SheetTitle className="sr-only">Navigation menu</SheetTitle>

                     <div className="flex flex-1 flex-col gap-1 p-4">
                        {navLinks.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">{link.label}</Link>)}
                        <a href="https://github.com" target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">GitHub</a>

                        <div className="mt-4 border-t border-border/60 pt-4">
                           <Link
                              href="#prompt-editor"
                              onClick={() => setOpen(false)}
                              className={cn(buttonVariants(), "w-full gap-2")}
                           >
                              <Sparkles className="size-4" />
                              Try Prompt Refine Agent
                              <ArrowUpRight className="ml-auto size-4" />
                           </Link>
                        </div>
                     </div>

                     <div className="border-t border-border/60 px-5 py-4"><p className="text-xs text-muted-foreground">Turn simple ideas into powerful prompts.</p></div>
                  </SheetContent>
               </Sheet>
            </div>
         </nav>
      </header>
   );
};

export default Navbar;