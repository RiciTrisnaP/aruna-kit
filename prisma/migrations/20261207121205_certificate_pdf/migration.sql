/*
  Warnings:

  - Added the required column `pdf` to the `Certificate` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Certificate" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "resultId" TEXT NOT NULL,
    "pdfSha256" TEXT NOT NULL,
    "pdf" BLOB NOT NULL,
    "issuedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "revoked" BOOLEAN NOT NULL DEFAULT false,
    CONSTRAINT "Certificate_resultId_fkey" FOREIGN KEY ("resultId") REFERENCES "TestResult" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Certificate" ("code", "id", "issuedAt", "pdfSha256", "resultId", "revoked") SELECT "code", "id", "issuedAt", "pdfSha256", "resultId", "revoked" FROM "Certificate";
DROP TABLE "Certificate";
ALTER TABLE "new_Certificate" RENAME TO "Certificate";
CREATE UNIQUE INDEX "Certificate_code_key" ON "Certificate"("code");
CREATE UNIQUE INDEX "Certificate_resultId_key" ON "Certificate"("resultId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
