// @refresh reload
import { mount, StartClient } from "@solidjs/start/client";
import { registerWebMCPTools } from "~/webmcp";

mount(() => <StartClient />, document.getElementById("app")!);

registerWebMCPTools();
