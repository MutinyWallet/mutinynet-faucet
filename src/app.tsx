// @refresh reload
import { MetaProvider, Title } from "@solidjs/meta";
import { Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { ErrorBoundary, Suspense } from "solid-js";
import "./app.css";

export default function App() {
  return (
    <Router
      root={(props) => (
        <MetaProvider>
          <Title>MUTINYNET</Title>
          <a
            href="https://github.com/benthecarman/mutinynet-cli"
            target="_blank"
            rel="noopener noreferrer"
            class="block w-full bg-white/10 px-4 py-2 text-center text-sm font-mono text-white hover:bg-white/20 transition-colors"
          >
            New: interact with mutinynet from the command line &rarr; <code>mutinynet-cli</code>
          </a>
          <Suspense>
            <ErrorBoundary fallback={(error) => <p class="p-4 text-center">Something went wrong: {String(error?.message ?? error)}</p>}>
              {props.children}
            </ErrorBoundary>
          </Suspense>
          <footer class="w-full border-t border-white/20 mt-8 py-6 text-center text-sm text-white/60">
            <p>
              For consulting, reach out at{" "}
              <a href="mailto:hello@mutinynet.com" class="underline text-white/80 hover:text-white">
                hello@mutinynet.com
              </a>
              {" "}&middot;{" "}
              <a
                href="https://x.com/benthecarman"
                target="_blank"
                rel="noopener noreferrer"
                class="underline text-white/80 hover:text-white"
              >
                @benthecarman
              </a>
            </p>
          </footer>
        </MetaProvider>
      )}
    >
      <FileRoutes />
    </Router>
  );
}
