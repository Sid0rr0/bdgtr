import { Effect } from "effect"
import { SqlClient } from "effect/sql"

/** SQLite's `user_version`: which upgrade steps this database has had. */
export const databaseVersion = () =>
  Effect.gen(function*() {
    const sql = yield* SqlClient.SqlClient
    const rows = yield* sql<{ user_version: number }>`PRAGMA user_version`
    return rows[0]!.user_version
  })
