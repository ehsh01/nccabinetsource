/**
 * Build-time prerender entry (used only by script/prerender.ts, never shipped to browsers).
 * Renders the home page to static HTML so crawlers that don't run JavaScript see the content.
 */
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import { HelmetProvider } from "react-helmet-async";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";

export function render(): string {
  const helmetContext = {};
  return renderToString(
    <HelmetProvider context={helmetContext}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Router ssrPath="/">
            <Home />
          </Router>
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>,
  );
}
