import { SqliteClient } from "@effect/sql-sqlite-node"
import { assert, layer } from "@effect/vitest"
import { Effect } from "effect"
import { SqlClient } from "effect/sql"
import { databaseVersion } from "./databaseVersion.ts"

layer(SqliteClient.layer({ filename: ":memory:" }), { buildPerTest: true })("databaseVersion", (it) => {
  it.effect("is 0 for a new database", () =>
    Effect.gen(function*() {
      assert.strictEqual(yield* databaseVersion(), 0)
    }))

  it.effect("is the version the last upgrade set", () =>
    Effect.gen(function*() {
      const sql = yield* SqlClient.SqlClient
      yield* sql`PRAGMA user_version = 7`
      assert.strictEqual(yield* databaseVersion(), 7)
    }))
})
