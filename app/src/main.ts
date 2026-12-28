import { Effect, Layer } from "effect"
import { BrowserHost } from "effect/ui/html"
import { App } from "./screens/App.ts"

BrowserHost.mount(App, {}, document.getElementById("root")!).pipe(Layer.launch, Effect.runFork)
