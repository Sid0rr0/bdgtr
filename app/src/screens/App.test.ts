import { layer } from "@effect/vitest"
import { Effect } from "effect"
import { HtmlLocator, HtmlPlay } from "effect/ui/html/testing"
import { TestHost } from "effect/ui/testing"
import { App } from "./App.ts"

layer(TestHost.layer(), { buildPerTest: true })("App", (it) => {
  it.effect("shows the app's name", () =>
    Effect.gen(function*() {
      const play = yield* HtmlPlay.make(App, {})
      yield* play.expect(HtmlLocator.role("heading", { name: "bdgtr" })).toExist()
    }))
})
