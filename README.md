# Playwright UI Test Automation Framework

Ein UI-Testautomatisierungsprojekt mit **Playwright** und **TypeScript**.

Das Projekt zeigt die automatisierte Prüfung der Anmeldefunktion der Testanwendung **SauceDemo**. Dabei werden sowohl positive als auch negative Testszenarien abgedeckt.

## Technologien

* **Playwright**
* **TypeScript**
* **Node.js**
* **Git / GitHub**
* **GitHub Actions**

## 📁 Projektstruktur

```text
playwright-ai-framework/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── pages/
│   └── LoginPage.ts
│
├── test-data/
│   └── credentials.ts
│
├── tests/
│   ├── fixtures.ts
│   └── login.spec.ts
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── README.md
```

## 🧪 Testszenarien

### Erfolgreiche Anmeldung

Überprüft, ob sich ein gültiger Benutzer erfolgreich anmelden kann und anschließend zur Produktseite weitergeleitet wird.

**Testbenutzer:** `standard_user`

**Erwartetes Ergebnis:**
Die Anmeldung ist erfolgreich und die URL enthält `/inventory`.

### Anmeldung mit gesperrtem Benutzer

Überprüft, ob ein gesperrter Benutzer sich nicht anmelden kann.

**Testbenutzer:** `locked_out_user`

**Erwartetes Ergebnis:**
Die Anmeldung wird abgelehnt und die erwartete Fehlermeldung wird angezeigt:

`Epic sadface: Sorry, this user has been locked out.`

## Architektur

Für die Strukturierung des Projekts wird das **Page Object Model (POM)** verwendet.

Dadurch werden Testszenarien und die technische Umsetzung der Benutzeroberfläche voneinander getrennt.

### Page Object

`pages/LoginPage.ts`

Enthält:

* Locatoren der Login-Seite;
* Aktionen für die Anmeldung;
* Navigation zur Login-Seite;
* Verarbeitung der Fehlermeldung.

### Testdaten

`test-data/credentials.ts`

Enthält wiederverwendbare Zugangsdaten für verschiedene Testbenutzer.

### Fixtures

`tests/fixtures.ts`

Stellt eine wiederverwendbare `LoginPage`-Instanz für die Tests bereit.

### Tests

`tests/login.spec.ts`

Enthält die Testszenarien und die zugehörigen Assertions.

##  Tests ausführen

Abhängigkeiten installieren:

```bash
npm install
```

Alle Tests ausführen:

```bash
npx playwright test
```

HTML-Testreport öffnen:

```bash
npx playwright show-report
```

## CI/CD

Das Projekt verwendet **GitHub Actions** zur automatischen Ausführung der Tests.

Die Playwright-Tests werden in der CI-Umgebung ausgeführt, wenn Änderungen in das Repository gepusht werden.

## Was wurde umgesetzt?

In diesem Projekt wurden folgende Bereiche praktisch umgesetzt:

* UI-Testautomatisierung mit Playwright;
* TypeScript;
* Page Object Model (POM);
* Playwright Fixtures;
* wiederverwendbare Testdaten;
* positive und negative Testszenarien;
* Assertions;
* Locator-Strategien;
* Git und GitHub;
* CI/CD mit GitHub Actions.

## Ziel des Projekts

Ziel des Projekts ist es, eine übersichtliche und erweiterbare Grundlage für die UI-Testautomatisierung zu erstellen und praktische Kenntnisse im Bereich **QA Automation** zu demonstrieren.
